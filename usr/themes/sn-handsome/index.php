<?php
/**
 * Sn Handsome 是一款清爽卡片式 Typecho 博客主题，适合个人博客、学习记录和作品展示。
 *
 * @package Sn Handsome
 * @author Sn
 * @version 1.0.0
 * @link https://github.com/okyody/sn-typecho-blog
 */

if (!defined('__TYPECHO_ROOT_DIR__')) exit;
$this->need('header.php');
?>

<main class="layout">
    <section class="content">
        <section class="hero card">
            <p class="eyebrow">Typecho Blog</p>
            <h1><?php echo htmlspecialchars($this->options->heroTitle ?: '记录学习、工具与想法', ENT_QUOTES, 'UTF-8'); ?></h1>
            <p><?php echo htmlspecialchars($this->options->heroSubtitle ?: '这里收集模型训练、开发工具、视频创作和日常折腾的笔记。', ENT_QUOTES, 'UTF-8'); ?></p>
            <form class="search" method="post" action="<?php $this->options->siteUrl(); ?>" role="search">
                <input type="text" name="s" placeholder="搜索文章" aria-label="搜索文章">
                <button type="submit">搜索</button>
            </form>
        </section>

        <?php while ($this->next()): ?>
            <article class="post-card card">
                <?php if (isset($this->fields->cover) && $this->fields->cover): ?>
                    <a class="post-cover" href="<?php $this->permalink(); ?>">
                        <img src="<?php $this->fields->cover(); ?>" alt="<?php $this->title(); ?>" loading="lazy" decoding="async">
                    </a>
                <?php else: ?>
                    <a class="post-cover post-cover-gradient" href="<?php $this->permalink(); ?>" aria-label="<?php $this->title(); ?>"></a>
                <?php endif; ?>
                <div class="post-body">
                    <div class="post-meta">
                        <time datetime="<?php $this->date('c'); ?>"><?php $this->date('Y-m-d'); ?></time>
                        <span><?php $this->category(', '); ?></span>
                        <span><?php $this->commentsNum('暂无评论', '1 条评论', '%d 条评论'); ?></span>
                        <span>约 <?php echo sn_reading_time($this->text); ?> 分钟</span>
                    </div>
                    <h2><a href="<?php $this->permalink(); ?>"><?php $this->title(); ?></a></h2>
                    <p><?php $this->excerpt(140, '...'); ?></p>
                    <a class="read-more" href="<?php $this->permalink(); ?>">继续阅读</a>
                </div>
            </article>
        <?php endwhile; ?>

        <nav class="pagination" aria-label="文章分页">
            <?php $this->pageNav('上一页', '下一页', 2, '...', array('wrapTag' => 'div', 'wrapClass' => 'page-nav', 'itemTag' => 'span', 'textTag' => 'a', 'currentClass' => 'current', 'prevClass' => 'prev', 'nextClass' => 'next')); ?>
        </nav>
    </section>

    <?php $this->need('sidebar.php'); ?>
</main>

<?php $this->need('footer.php'); ?>
