import os
import shutil
import re
from pathlib import Path

def move_assets_and_update_links(base_dir):
    """
    将 base_dir 下所有后缀为 .assets 的目录移动到 base_dir/assets/ 目录下，
    并更新 base_dir 下所有 .md 文件中的图片引用路径。

    Args:
        base_dir (str or Path): 需要处理的根目录路径。
    """
    base_path = Path(base_dir)
    if not base_path.exists():
        print(f"错误：指定的目录 '{base_dir}' 不存在。")
        return

    # 1. 创建目标 assets 目录
    target_assets_dir = base_path / "assets"
    target_assets_dir.mkdir(exist_ok=True)  # 如果已存在则不报错
    print(f"确保目标目录存在: {target_assets_dir}")

    # 2. 查找并移动所有 .assets 目录
    moved_dirs = []  # 记录移动的目录，用于后续路径替换
    for item in base_path.iterdir():
        if item.is_dir() and item.suffix == '.assets':  # 检查后缀是否为 .assets
            # 构造目标路径
            dest_path = target_assets_dir / item.name
            try:
                shutil.move(str(item), str(dest_path))
                print(f"已移动目录: {item} -> {dest_path}")
                # 记录原路径（相对于 base_path）和新路径（相对于 base_path）的映射
                # 原路径: item.relative_to(base_path) -> 例如: 'some.assets'
                # 新路径: dest_path.relative_to(base_path) -> 例如: 'assets/some.assets'
                moved_dirs.append({
                    'old_relative': item.relative_to(base_path),
                    'new_relative': dest_path.relative_to(base_path)
                })
            except Exception as e:
                print(f"移动目录失败 {item}: {e}")

    if not moved_dirs:
        print("在指定目录下未找到任何 .assets 目录。")
        return # 如果没有移动任何目录，无需进行文件更新

    # 3. 更新 .md 文件中的图片引用
    # 编译一个正则表达式，用于匹配 Markdown 图片语法 ![...](path) 或 <img src="path" ...>
    # 这里主要处理常见的 Markdown 图片语法 ![alt](src)
    # 我们需要捕获图片路径 `src`
    # 注意：路径可能包含空格、特殊字符，但通常不包含 ')' 或 '}' (在 Markdown 链接中)
    # 使用非贪婪匹配 (?P<src>[^)]+) 来捕获 src 内容
    img_pattern = re.compile(r'!\[(?P<alt>[^]]*)\]\((?P<src>[^)]+)\)', re.IGNORECASE)

    # 对于 <img> 标签，模式更复杂，这里简化处理，只处理 src="..."
    img_tag_pattern = re.compile(r'<img[^>]+src="(?P<src>[^"]+)"', re.IGNORECASE)

    md_files_updated = 0
    for md_file in base_path.rglob("*.md"):  # 使用 rglob 递归查找所有 .md 文件
        # 跳过可能在 assets 目录下的 .md 文件（如果有的话，通常不会有）
        if target_assets_dir in md_file.parents:
            continue

        try:
            with open(md_file, 'r', encoding='utf-8') as f:
                content = f.read()

            # 记录修改次数
            modifications = 0

            # 处理每个被移动的 .assets 目录
            for moved in moved_dirs:
                old_path_str = str(moved['old_relative'])
                new_path_str = str(moved['new_relative'])

                # 函数：用于替换匹配到的图片路径
                def replace_src(match):
                    nonlocal modifications
                    alt_text = match.group('alt')
                    src_path = match.group('src')
                    # 检查 src_path 是否包含旧的 .assets 路径
                    if old_path_str in src_path:
                        # 替换为新的路径
                        new_src = src_path.replace(old_path_str, new_path_str, 1) # 只替换第一个匹配项（通常是正确的）
                        modifications += 1
                        return f'![{alt_text}]({new_src})'
                    return match.group(0) # 未改变

                # 应用正则表达式替换
                new_content = img_pattern.sub(replace_src, content)
                content = new_content # 更新 content 以供下一次替换

                # 同样处理 <img> 标签
                def replace_img_src(match):
                    nonlocal modifications
                    src_path = match.group('src')
                    if old_path_str in src_path:
                        new_src = src_path.replace(old_path_str, new_path_str, 1)
                        modifications += 1
                        return f'<img{match.group(0)[3:match.start("src")]}src="{new_src}"'
                    return match.group(0)

                new_content = img_tag_pattern.sub(replace_img_src, content)
                content = new_content

            # 如果有修改，则写回文件
            if modifications > 0:
                with open(md_file, 'w', encoding='utf-8') as f:
                    f.write(content)
                print(f"已更新文件: {md_file} (修改了 {modifications} 处引用)")
                md_files_updated += 1

        except Exception as e:
            print(f"处理文件失败 {md_file}: {e}")

    print(f"\n操作完成！")
    print(f"移动了 {len(moved_dirs)} 个 .assets 目录。")
    print(f"更新了 {md_files_updated} 个 .md 文件中的图片路径。")

# --- 使用示例 ---
if __name__ == "__main__":
    # 请将 'your_target_directory' 替换为您要处理的实际目录路径
    target_directory = r"D:\\workspace\\studyWorkSpace\\road-of-coding\\系统架构设计"  # Windows 路径示例
    # target_directory = "/path/to/your_target_directory"  # Linux/Mac 路径示例

    move_assets_and_update_links(target_directory)
