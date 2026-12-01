<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<footer class="site-footer">
    <p><?php echo htmlspecialchars($this->options->footerText ?: '© Sn. 保持好奇，持续构建。', ENT_QUOTES, 'UTF-8'); ?></p>
    <p>Powered by <a href="https://typecho.org/">Typecho</a> · Theme Sn Handsome</p>
</footer>
<button class="back-top" type="button" data-back-top aria-label="回到顶部">↑</button>
<script src="<?php $this->options->themeUrl('assets/app.js'); ?>"></script>
<?php $this->footer(); ?>
</body>
</html>
