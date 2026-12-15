#!/bin/bash
# kullanım: vo-fetch.sh <id> <session/gen> <expires> <signature>
U='https://elevenlabsusercontent.com/database/workspace/2521c74f5d44479999c34d661ee569e5/content_generation'
curl -s -m 60 -o "assets/vo_batches/$1.mp3" -w "$1 %{http_code}\n" "$U/$2/content.mp3?Expires=$3&KeyName=assets-cdn-key-1&Signature=$4"
