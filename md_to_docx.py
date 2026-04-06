import os
from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

# 读取Markdown文件
def read_markdown(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

# 生成Word文档
def generate_word(markdown_content, output_path):
    doc = Document()
    
    # 设置默认字体
    style = doc.styles['Normal']
    font = style.font
    font.name = 'SimSun'
    font.size = Pt(12)
    
    lines = markdown_content.split('\n')
    current_heading_level = 0
    table_data = []
    in_table = False
    
    for line in lines:
        line = line.strip()
        
        # 处理标题
        if line.startswith('#'):
            # 结束表格（如果在表格中）
            if in_table:
                add_table(doc, table_data)
                table_data = []
                in_table = False
            
            # 确定标题级别
            heading_level = line.count('#')
            text = line.lstrip('#').strip()
            
            if heading_level == 1:
                # 一级标题
                p = doc.add_heading(text, level=0)
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                font = p.runs[0].font
                font.size = Pt(16)
                font.bold = True
            elif heading_level == 2:
                # 二级标题
                p = doc.add_heading(text, level=1)
                font = p.runs[0].font
                font.size = Pt(14)
                font.bold = True
            elif heading_level == 3:
                # 三级标题
                p = doc.add_heading(text, level=2)
                font = p.runs[0].font
                font.size = Pt(12)
                font.bold = True
            elif heading_level == 4:
                # 四级标题
                p = doc.add_heading(text, level=3)
                font = p.runs[0].font
                font.size = Pt(12)
                font.bold = True
            
            current_heading_level = heading_level
        
        # 处理表格
        elif line.startswith('|'):
            if not in_table:
                in_table = True
            # 解析表格行
            cells = [cell.strip() for cell in line.split('|') if cell.strip()]
            table_data.append(cells)
        
        # 处理列表项
        elif line.startswith('- '):
            # 结束表格（如果在表格中）
            if in_table:
                add_table(doc, table_data)
                table_data = []
                in_table = False
            
            # 添加列表项
            p = doc.add_paragraph()
            p.add_run('• ').bold = True
            p.add_run(line[2:])
            p.paragraph_format.left_indent = Pt(20)
        
        # 处理普通文本
        elif line:
            # 结束表格（如果在表格中）
            if in_table:
                add_table(doc, table_data)
                table_data = []
                in_table = False
            
            # 添加普通段落
            p = doc.add_paragraph(line)
    
    # 处理最后一个表格
    if in_table:
        add_table(doc, table_data)
    
    # 保存文档
    doc.save(output_path)
    print(f"Word文档已生成: {output_path}")

# 添加表格
def add_table(doc, table_data):
    if not table_data:
        return
    
    # 创建表格
    rows = len(table_data)
    cols = len(table_data[0])
    table = doc.add_table(rows=rows, cols=cols)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    
    # 填充表格数据
    for i, row_data in enumerate(table_data):
        for j, cell_data in enumerate(row_data):
            cell = table.cell(i, j)
            cell.text = cell_data
            # 设置表格单元格字体
            for paragraph in cell.paragraphs:
                for run in paragraph.runs:
                    run.font.name = 'SimSun'
                    run.font.size = Pt(10)
    
    # 添加表格标题（如果第一行是表头）
    if rows > 1:
        heading_row = table.rows[0]
        for cell in heading_row.cells:
            for paragraph in cell.paragraphs:
                for run in paragraph.runs:
                    run.bold = True

if __name__ == '__main__':
    input_file = '需求分析文档.md'
    output_file = '需求分析文档.docx'
    
    if os.path.exists(input_file):
        markdown_content = read_markdown(input_file)
        generate_word(markdown_content, output_file)
    else:
        print(f"文件不存在: {input_file}")