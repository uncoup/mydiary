import pygame
import random
import sys

# 게임 상수 정의
GRID_WIDTH = 10
GRID_HEIGHT = 20
CELL_SIZE = 30
GRID_X_OFFSET = 50
GRID_Y_OFFSET = 50

# 색상 정의
BLACK = (0, 0, 0)
WHITE = (255, 255, 255)
CYAN = (0, 255, 255)
BLUE = (0, 0, 255)
ORANGE = (255, 165, 0)
YELLOW = (255, 255, 0)
GREEN = (0, 255, 0)
PURPLE = (128, 0, 128)
RED = (255, 0, 0)
GRAY = (128, 128, 128)

# 테트리스 블록 모양 정의
TETROMINOES = {
    'I': [['.....',
           '..#..',
           '..#..',
           '..#..',
           '..#..'],
          ['.....',
           '.....',
           '####.',
           '.....',
           '.....']],
    
    'O': [['.....',
           '.....',
           '.##..',
           '.##..',
           '.....']],
    
    'T': [['.....',
           '.....',
           '.#...',
           '###..',
           '.....'],
          ['.....',
           '.....',
           '.#...',
           '.##..',
           '.#...'],
          ['.....',
           '.....',
           '.....',
           '###..',
           '.#...'],
          ['.....',
           '.....',
           '.#...',
           '##...',
           '.#...']],
    
    'S': [['.....',
           '.....',
           '.##..',
           '##...',
           '.....'],
          ['.....',
           '.#...',
           '.##..',
           '..#..',
           '.....']],
    
    'Z': [['.....',
           '.....',
           '##...',
           '.##..',
           '.....'],
          ['.....',
           '..#..',
           '.##..',
           '.#...',
           '.....']],
    
    'J': [['.....',
           '.#...',
           '.#...',
           '##...',
           '.....'],
          ['.....',
           '.....',
           '#....',
           '###..',
           '.....'],
          ['.....',
           '.##..',
           '.#...',
           '.#...',
           '.....'],
          ['.....',
           '.....',
           '###..',
           '..#..',
           '.....']],
    
    'L': [['.....',
           '..#..',
           '..#..',
           '.##..',
           '.....'],
          ['.....',
           '.....',
           '###..',
           '#....',
           '.....'],
          ['.....',
           '##...',
           '.#...',
           '.#...',
           '.....'],
          ['.....',
           '.....',
           '..#..',
           '###..',
           '.....']]
}

# 블록 색상 매핑
TETROMINO_COLORS = {
    'I': CYAN,
    'O': YELLOW,
    'T': PURPLE,
    'S': GREEN,
    'Z': RED,
    'J': BLUE,
    'L': ORANGE
}

class Tetromino:
    def __init__(self, shape, color):
        self.shape = shape
        self.color = color
        self.x = GRID_WIDTH // 2 - 2
        self.y = 0
        self.rotation = 0
        self.shape_data = TETROMINOES[shape]
    
    def get_rotated_shape(self):
        return self.shape_data[self.rotation % len(self.shape_data)]
    
    def get_cells(self):
        cells = []
        shape = self.get_rotated_shape()
        for y, row in enumerate(shape):
            for x, cell in enumerate(row):
                if cell == '#':
                    cells.append((self.x + x, self.y + y))
        return cells

class TetrisGame:
    def __init__(self):
        pygame.init()
        self.screen = pygame.display.set_mode((500, 700))
        pygame.display.set_caption("테트리스")
        self.clock = pygame.time.Clock()
        
        # 게임 상태 초기화
        self.grid = [[BLACK for _ in range(GRID_WIDTH)] for _ in range(GRID_HEIGHT)]
        self.current_piece = self.get_new_piece()
        self.next_piece = self.get_new_piece()
        self.score = 0
        self.level = 1
        self.lines_cleared = 0
        self.fall_time = 0
        self.fall_speed = 500  # 밀리초
        
        # 폰트 설정
        self.font = pygame.font.Font(None, 36)
        self.small_font = pygame.font.Font(None, 24)
        
    def get_new_piece(self):
        shape = random.choice(list(TETROMINOES.keys()))
        color = TETROMINO_COLORS[shape]
        return Tetromino(shape, color)
    
    def is_valid_position(self, piece, dx=0, dy=0, rotation=None):
        if rotation is None:
            rotation = piece.rotation
        
        # 임시로 회전된 모양 가져오기
        temp_piece = Tetromino(piece.shape, piece.color)
        temp_piece.x = piece.x + dx
        temp_piece.y = piece.y + dy
        temp_piece.rotation = rotation
        
        cells = temp_piece.get_cells()
        
        for x, y in cells:
            # 경계 검사
            if x < 0 or x >= GRID_WIDTH or y >= GRID_HEIGHT:
                return False
            # 다른 블록과 충돌 검사
            if y >= 0 and self.grid[y][x] != BLACK:
                return False
        
        return True
    
    def place_piece(self, piece):
        cells = piece.get_cells()
        for x, y in cells:
            if y >= 0:
                self.grid[y][x] = piece.color
    
    def clear_lines(self):
        lines_to_clear = []
        
        # 완성된 라인 찾기
        for y in range(GRID_HEIGHT):
            if all(cell != BLACK for cell in self.grid[y]):
                lines_to_clear.append(y)
        
        # 라인 삭제 및 위 라인들 아래로 이동
        for line in lines_to_clear:
            del self.grid[line]
            self.grid.insert(0, [BLACK for _ in range(GRID_WIDTH)])
        
        # 점수 및 레벨 업데이트
        if lines_to_clear:
            self.lines_cleared += len(lines_to_clear)
            self.score += len(lines_to_clear) * 100 * self.level
            self.level = self.lines_cleared // 10 + 1
            self.fall_speed = max(50, 500 - (self.level - 1) * 50)
    
    def move_piece(self, dx, dy):
        if self.is_valid_position(self.current_piece, dx, dy):
            self.current_piece.x += dx
            self.current_piece.y += dy
            return True
        return False
    
    def rotate_piece(self):
        new_rotation = (self.current_piece.rotation + 1) % len(self.current_piece.shape_data)
        if self.is_valid_position(self.current_piece, rotation=new_rotation):
            self.current_piece.rotation = new_rotation
            return True
        return False
    
    def drop_piece(self):
        if not self.move_piece(0, 1):
            self.place_piece(self.current_piece)
            self.clear_lines()
            self.current_piece = self.next_piece
            self.next_piece = self.get_new_piece()
            
            # 게임 오버 검사
            if not self.is_valid_position(self.current_piece):
                return False  # 게임 오버
        return True
    
    def draw_grid(self):
        # 그리드 테두리 그리기
        pygame.draw.rect(self.screen, WHITE, 
                        (GRID_X_OFFSET - 1, GRID_Y_OFFSET - 1, 
                         GRID_WIDTH * CELL_SIZE + 2, GRID_HEIGHT * CELL_SIZE + 2), 1)
        
        # 그리드 셀 그리기
        for y in range(GRID_HEIGHT):
            for x in range(GRID_WIDTH):
                rect = pygame.Rect(
                    GRID_X_OFFSET + x * CELL_SIZE,
                    GRID_Y_OFFSET + y * CELL_SIZE,
                    CELL_SIZE,
                    CELL_SIZE
                )
                pygame.draw.rect(self.screen, self.grid[y][x], rect)
                pygame.draw.rect(self.screen, GRAY, rect, 1)
    
    def draw_piece(self, piece):
        cells = piece.get_cells()
        for x, y in cells:
            if 0 <= x < GRID_WIDTH and y >= 0:
                rect = pygame.Rect(
                    GRID_X_OFFSET + x * CELL_SIZE,
                    GRID_Y_OFFSET + y * CELL_SIZE,
                    CELL_SIZE,
                    CELL_SIZE
                )
                pygame.draw.rect(self.screen, piece.color, rect)
                pygame.draw.rect(self.screen, WHITE, rect, 2)
    
    def draw_next_piece(self):
        # 다음 블록 표시 영역
        next_x = GRID_X_OFFSET + GRID_WIDTH * CELL_SIZE + 20
        next_y = GRID_Y_OFFSET + 50
        
        # "다음 블록" 텍스트
        text = self.small_font.render("다음 블록:", True, WHITE)
        self.screen.blit(text, (next_x, next_y - 30))
        
        # 다음 블록 그리기
        shape = self.next_piece.get_rotated_shape()
        for y, row in enumerate(shape):
            for x, cell in enumerate(row):
                if cell == '#':
                    rect = pygame.Rect(
                        next_x + x * 20,
                        next_y + y * 20,
                        20,
                        20
                    )
                    pygame.draw.rect(self.screen, self.next_piece.color, rect)
                    pygame.draw.rect(self.screen, WHITE, rect, 1)
    
    def draw_info(self):
        info_x = GRID_X_OFFSET + GRID_WIDTH * CELL_SIZE + 20
        info_y = GRID_Y_OFFSET + 200
        
        # 점수 표시
        score_text = self.font.render(f"점수: {self.score}", True, WHITE)
        self.screen.blit(score_text, (info_x, info_y))
        
        # 레벨 표시
        level_text = self.font.render(f"레벨: {self.level}", True, WHITE)
        self.screen.blit(level_text, (info_x, info_y + 40))
        
        # 삭제된 라인 수 표시
        lines_text = self.font.render(f"라인: {self.lines_cleared}", True, WHITE)
        self.screen.blit(lines_text, (info_x, info_y + 80))
        
        # 조작법 표시
        controls_y = info_y + 150
        controls = [
            "조작법:",
            "← → : 좌우 이동",
            "↓ : 빠른 낙하",
            "↑ : 회전",
            "스페이스 : 즉시 낙하",
            "Q : 종료"
        ]
        
        for i, text in enumerate(controls):
            color = WHITE if i == 0 else GRAY
            font = self.small_font if i > 0 else self.font
            rendered_text = font.render(text, True, color)
            self.screen.blit(rendered_text, (info_x, controls_y + i * 25))
    
    def hard_drop(self):
        while self.move_piece(0, 1):
            self.score += 2  # 하드 드롭 보너스 점수
    
    def run(self):
        running = True
        game_over = False
        
        while running:
            dt = self.clock.tick(60)
            self.fall_time += dt
            
            # 이벤트 처리
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    running = False
                
                elif event.type == pygame.KEYDOWN and not game_over:
                    if event.key == pygame.K_LEFT:
                        self.move_piece(-1, 0)
                    elif event.key == pygame.K_RIGHT:
                        self.move_piece(1, 0)
                    elif event.key == pygame.K_DOWN:
                        if self.move_piece(0, 1):
                            self.score += 1
                    elif event.key == pygame.K_UP:
                        self.rotate_piece()
                    elif event.key == pygame.K_SPACE:
                        self.hard_drop()
                    elif event.key == pygame.K_q:
                        running = False
                
                elif event.type == pygame.KEYDOWN and game_over:
                    if event.key == pygame.K_r:
                        # 게임 재시작
                        self.__init__()
                        game_over = False
                    elif event.key == pygame.K_q:
                        running = False
            
            # 게임 로직 업데이트 (게임 오버가 아닐 때만)
            if not game_over:
                if self.fall_time >= self.fall_speed:
                    if not self.drop_piece():
                        game_over = True
                    self.fall_time = 0
            
            # 화면 그리기
            self.screen.fill(BLACK)
            self.draw_grid()
            
            if not game_over:
                self.draw_piece(self.current_piece)
                self.draw_next_piece()
            
            self.draw_info()
            
            # 게임 오버 메시지
            if game_over:
                game_over_text = self.font.render("게임 오버!", True, RED)
                restart_text = self.small_font.render("R키: 재시작, Q키: 종료", True, WHITE)
                
                # 화면 중앙에 메시지 표시
                game_over_rect = game_over_text.get_rect(center=(250, 300))
                restart_rect = restart_text.get_rect(center=(250, 330))
                
                self.screen.blit(game_over_text, game_over_rect)
                self.screen.blit(restart_text, restart_rect)
            
            pygame.display.flip()
        
        pygame.quit()
        sys.exit()

def main():
    game = TetrisGame()
    game.run()

if __name__ == "__main__":
    main()

