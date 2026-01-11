#!/bin/bash
# download_models.sh
models=(
    "Qwen/Qwen2.5-7B-Instruct-GGUF"
    "bartowski/Llama-3.2-3B-Instruct-GGUF"
)

for model in "${models[@]}"; do
    huggingface-cli download $model --local-dir ./models/$model
    echo "下载完成: $model"
done
