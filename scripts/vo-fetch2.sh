#!/bin/bash
# kullanım: vo-fetch2.sh <dir> <id> <session/gen> <expires> <signature>
U='https://elevenlabsusercontent.com/database/workspace/2521c74f5d44479999c34d661ee569e5/content_generation'
curl -s -m 60 -o "$1/$2.mp3" -w "$2 %{http_code}\n" "$U/$3/content.mp3?Expires=$4&KeyName=assets-cdn-key-1&Signature=$5"
