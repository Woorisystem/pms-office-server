#!/bin/bash

# 🚀 PMS Office Server 배포 스크립트
# 사용법: bash deploy.sh

set -e

echo "======================================"
echo "  PMS Office Server 배포 시작"
echo "======================================"

# 변수 설정
REMOTE_USER="root"
REMOTE_HOST="192.168.0.75"
REMOTE_PORT="22"
REMOTE_PATH="/home/pms-office/pms-office-server"
LOCAL_PATH="."

echo ""
echo "📦 Step 1: 빌드 중..."
npm run build

echo ""
echo "📤 Step 2: 원격 서버에 파일 전송 중..."
# 원격 디렉토리 생성
ssh -p $REMOTE_PORT $REMOTE_USER@$REMOTE_HOST "mkdir -p $REMOTE_PATH"

# 파일 전송 (node_modules 제외)
scp -P $REMOTE_PORT -r \
  --exclude=node_modules \
  --exclude=.git \
  --exclude=dist \
  --exclude=coverage \
  --exclude=.env \
  $LOCAL_PATH/* $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/

echo ""
echo "🔧 Step 3: 원격 서버에서 설치 및 시작..."
ssh -p $REMOTE_PORT $REMOTE_USER@$REMOTE_HOST << 'EOF'
cd /home/pms-office/pms-office-server

echo "📚 npm 의존성 설치 중..."
npm install

echo "🚀 PM2로 서버 시작 중..."
pm2 delete pms-office-server 2>/dev/null || true
pm2 start npm --name "pms-office-server" -- run start:prod
pm2 save

echo "✅ 서버 배포 완료!"
pm2 list
EOF

echo ""
echo "======================================"
echo "  ✅ 배포 완료!"
echo "======================================"
echo ""
echo "📌 접속 정보:"
echo "   - 백엔드: http://192.168.0.75:3000"
echo "   - API: http://192.168.0.75:3000/warehouse-objects"
echo ""
echo "📊 서버 상태 확인:"
echo "   ssh root@192.168.0.75 'pm2 list'"
echo ""
echo "📋 로그 확인:"
echo "   ssh root@192.168.0.75 'pm2 logs pms-office-server'"
echo ""
