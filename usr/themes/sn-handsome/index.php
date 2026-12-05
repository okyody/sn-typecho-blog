<?php
/**
 * TheOne Lab 是一款交互式技术博客主题：用系统图、模拟器、阅读进度与结构化元信息呈现技术内容。
 *
 * @package TheOne Lab
 * @author Sn
 * @version 1.0.0
 * @link https://github.com/okyody/sn-typecho-blog
 */

if (!defined('__TYPECHO_ROOT_DIR__')) exit;
$this->need('header.php');
?>

<main class="layout">
    <section class="content">
        <section class="hero card lab-hero">
            <p class="eyebrow">TheOne Lab</p>
            <h1><?php echo htmlspecialchars($this->options->heroTitle ?: '把技术写成可观察的系统', ENT_QUOTES, 'UTF-8'); ?></h1>
            <p><?php echo htmlspecialchars($this->options->heroSubtitle ?: '文章之外，页面本身也展示搜索、缓存、校验与发布链路。', ENT_QUOTES, 'UTF-8'); ?></p>
            <form class="search" method="post" action="<?php $this->options->siteUrl(); ?>" role="search">
                <input type="text" name="s" placeholder="搜索文章" aria-label="搜索文章">
                <button type="submit">搜索</button>
            </form>
            <div class="lab-flow" aria-label="发布链路"><span>内容源</span><i></i><span>索引</span><i></i><span>校验</span><i></i><span>双站发布</span></div>
            <div class="lab-sim" data-lab-sim>
                <label>文章数量 <output data-lab-posts-out>24</output><input type="range" min="6" max="160" value="24" data-lab-posts></label>
                <label>校验严格度 <output data-lab-strict-out>3</output><input type="range" min="1" max="5" value="3" data-lab-strict></label>
                <p>估算索引 <strong data-lab-index>—</strong> · 质量分 <strong data-lab-quality>—</strong></p>
            </div>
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
