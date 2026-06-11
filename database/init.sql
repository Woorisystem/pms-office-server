-- 🗄️ PMS Office 데이터베이스 초기화 스크립트
-- MySQL 실행 방법: mysql -h 192.168.0.75 -u root -p pms_office < init.sql

-- ============================================
-- 1️⃣ 창고 객체 테이블
-- ============================================
CREATE TABLE IF NOT EXISTS warehouse_objects (
  id VARCHAR(36) PRIMARY KEY COMMENT 'UUID',
  label VARCHAR(100) NOT NULL COMMENT '객체 이름',
  category VARCHAR(50) NOT NULL COMMENT '카테고리',
  color VARCHAR(7) NOT NULL COMMENT '16진수 색상코드',
  size JSON NOT NULL COMMENT '[가로, 높이, 깊이]',
  preview VARCHAR(50) NOT NULL COMMENT '미리보기 타입',
  position_x FLOAT NOT NULL COMMENT 'X 좌표',
  position_y FLOAT NOT NULL COMMENT 'Y 좌표',
  position_z FLOAT NOT NULL COMMENT 'Z 좌표',
  contents VARCHAR(255) COMMENT '내용물 표기 (예: 주차면 150ea)',
  note TEXT COMMENT '비고',
  status ENUM('active', 'inactive', 'damaged') DEFAULT 'active' COMMENT '상태',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '생성일',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정일',
  INDEX idx_category (category),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='창고 객체 정보';

-- ============================================
-- 2️⃣ 자재 테이블
-- ============================================
CREATE TABLE IF NOT EXISTS materials (
  id VARCHAR(36) PRIMARY KEY COMMENT 'UUID',
  warehouse_object_id VARCHAR(36) NOT NULL COMMENT '객체 ID (외래키)',
  name VARCHAR(100) NOT NULL COMMENT '자재명',
  quantity INT NOT NULL COMMENT '수량',
  unit VARCHAR(20) COMMENT '단위 (개, box, kg 등)',
  location VARCHAR(100) COMMENT '위치',
  note TEXT COMMENT '비고',
  status ENUM('available', 'in-use', 'damaged', 'expired') DEFAULT 'available' COMMENT '상태',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '생성일',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '수정일',
  CONSTRAINT fk_warehouse_object FOREIGN KEY (warehouse_object_id)
    REFERENCES warehouse_objects(id) ON DELETE CASCADE,
  INDEX idx_warehouse_object_id (warehouse_object_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='자재 정보';

-- ============================================
-- 3️⃣ 초기 데이터 (사이드바 아이템)
-- ============================================

-- 갈색 테이블
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '갈색 테이블',
  'table',
  '#7a4f2a',
  '[3.2, 0.78, 1.0]',
  'table',
  0, 0.39, 0,
  '테이블',
  'active'
);

-- 흰색 테이블
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '흰색 테이블',
  'table',
  '#f0eeea',
  '[2.4, 0.78, 0.8]',
  'table',
  0, 0.39, 0,
  '작업용 테이블',
  'active'
);

-- 흰색 선반
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '흰색 선반',
  'shelf',
  '#e8e8e0',
  '[1.0, 2.0, 0.5]',
  'shelf',
  0, 1, 0,
  '선반',
  'active'
);

-- 흰색 캐비닛
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '흰색 캐비닛',
  'cabinet',
  '#f0ece4',
  '[2.4, 2.8, 0.6]',
  'cabinet',
  0, 1.4, 0,
  '보관함',
  'active'
);

-- 에어컨
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '에어컨',
  'ac',
  '#f5f5f5',
  '[0.65, 2.7, 0.65]',
  'ac',
  0, 1.35, 0,
  '냉방',
  'active'
);

-- 박스 더미
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '박스 더미',
  'box',
  '#c8a96a',
  '[2.8, 2.2, 2.0]',
  'box',
  0, 1.1, 0,
  '박스 보관',
  'active'
);

-- 검은색 선반 (볼트통)
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '검은색 선반 (볼트통)',
  'shelf-black',
  '#1a1a1a',
  '[1.5, 2.5, 0.6]',
  'shelf-black-with-bolt',
  0, 1.25, 0,
  '주차면 150ea 구역등 150ea',
  'active'
);

-- 흰색 작업대
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '흰색 작업대',
  'table-long',
  '#ffffff',
  '[2.0, 0.08, 0.8]',
  'table-long',
  0, 0.04, 0,
  '작업 스테이션',
  'active'
);

-- 회색 자재더미
INSERT INTO warehouse_objects (id, label, category, color, size, preview, position_x, position_y, position_z, contents, status)
VALUES (
  UUID(),
  '회색 자재더미',
  'material',
  '#888888',
  '[1.2, 1.5, 1.0]',
  'material-stack',
  0, 0.75, 0,
  '자재 보관',
  'active'
);

-- ============================================
-- 4️⃣ 샘플 자재 데이터
-- ============================================

-- 검은색 선반의 자재 샘플
INSERT INTO materials (id, warehouse_object_id, name, quantity, unit, location, status)
SELECT UUID(), id, '스테인레스 볼트', 50, '개', '창고', 'available'
FROM warehouse_objects WHERE label = '검은색 선반 (볼트통)' LIMIT 1;

INSERT INTO materials (id, warehouse_object_id, name, quantity, unit, location, status)
SELECT UUID(), id, '철제 너트', 100, '개', '창고', 'available'
FROM warehouse_objects WHERE label = '검은색 선반 (볼트통)' LIMIT 1;

-- 흰색 선반의 자재 샘플
INSERT INTO materials (id, warehouse_object_id, name, quantity, unit, location, status)
SELECT UUID(), id, '스텐레스 와셔', 75, '개', '창고', 'available'
FROM warehouse_objects WHERE label = '흰색 선반' LIMIT 1;

-- ============================================
-- 5️⃣ 테이블 확인
-- ============================================
SELECT '✅ warehouse_objects 테이블' AS status;
SELECT COUNT(*) as '총 객체 수' FROM warehouse_objects;

SELECT '✅ materials 테이블' AS status;
SELECT COUNT(*) as '총 자재 수' FROM materials;

-- ============================================
-- 6️⃣ 데이터 조회 쿼리
-- ============================================
-- 전체 객체와 자재 조회
SELECT
  wo.id, wo.label, wo.category, wo.status,
  COUNT(m.id) as material_count
FROM warehouse_objects wo
LEFT JOIN materials m ON wo.id = m.warehouse_object_id
GROUP BY wo.id, wo.label, wo.category, wo.status;
