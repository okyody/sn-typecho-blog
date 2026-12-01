<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<?php $this->need('header.php'); ?>

<main class="layout">
    <section class="content">
        <section class="card archive-head">
            <p class="eyebrow">Archive</p>
            <h1><?php $this->archiveTitle(array(
                'category' => _t('分类 %s 下的文章'),
                'search' => _t('包含关键字 %s 的文章'),
                'tag' => _t('标签 %s 下的文章'),
                'author' => _t('%s 发布的文章')
            ), '', ''); ?></h1>
        </section>

        <?php if ($this->have()): ?>
            <?php while ($this->next()): ?>
                <article class="post-card card">
                    <div class="post-body">
                        <div class="post-meta">
                            <time datetime="<?php $this->date('c'); ?>"><?php $this->date('Y-m-d'); ?></time>
                            <span><?php $this->category(', '); ?></span>
                        </div>
                        <h2><a href="<?php $this->permalink(); ?>"><?php $this->title(); ?></a></h2>
                        <p><?php $this->excerpt(120, '...'); ?></p>
                    </div>
                </article>
            <?php endwhile; ?>
            <nav class="pagination" aria-label="归档分页">
                <?php $this->pageNav('上一页', '下一页', 2, '...', array('wrapTag' => 'div', 'wrapClass' => 'page-nav', 'itemTag' => 'span', 'textTag' => 'a', 'currentClass' => 'current', 'prevClass' => 'prev', 'nextClass' => 'next')); ?>
            </nav>
        <?php else: ?>
            <section class="card empty-card">
                <h2>没有找到文章</h2>
                <p>换一个关键词或分类再试试。</p>
            </section>
        <?php endif; ?>
    </section>

    <?php $this->need('sidebar.php'); ?>
</main>

<?php $this->need('footer.php'); ?>
