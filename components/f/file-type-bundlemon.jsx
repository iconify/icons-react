import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.epu15hb3t {
  cx: 23.78px;
  cy: 24.3px;
  r: 5.18px;
  fill: var(--svg-color--03cc00, #03cc00);
}

.eujns8b4p {
  fill: var(--svg-color--f0f0f0, #f0f0f0);
  d: path("m17.6 4.6l-3.2 2.1l3.7 2l3.1-2zm-5.7 3.6l-4.7 2.9l3.6 2.1l4.7-2.9z");
}

.gv-201b8r {
  fill: var(--svg-color--f7ba61, #f7ba61);
  d: path("m13.9 27.4l4.7-2.6l6.2-3.6V8.7L13.9 15z");
}

.qv5jvsbxa {
  fill: var(--svg-color--d9d9d9, #d9d9d9);
  d: path("m10.8 18.6l-3.6-2.1v-5.4l3.6 2.1z");
}

.r0oagj41s {
  d: path("m21.45 13.4l-4.67 2.67a.52.52 0 1 0 .52.9l4.66-2.67a.52.52 0 0 0-.52-.9m3.9-4.66l-.03-.14l-.02-.05l-.03-.07l-.04-.05l-.04-.06l-.05-.04l-.06-.04l-10.89-6.22a.5.5 0 0 0-.5 0L2.77 8.3l-.05.04l-.06.04l-.04.06l-.07.12l-.02.05l-.02.14v12.44a.5.5 0 0 0 .26.45l10.88 6.22l.09.03l.04.02h.31l.08-.04l4.05-2.25A5.7 5.7 0 0 0 29.32 23a5.7 5.7 0 0 0-4-4.18zm-13.47.1l2.62 1.5l-3.52 2.33l-2.62-1.5zm-3.3 3.9l1.72.97v3.99L7.7 16.22v-4zm9.48-4.6l-2.62-1.5L17.6 5.2l2.61 1.5zm-1.47-3.51l-2.42 1.6a.5.5 0 0 0-.15.72l.18.17l3.63 2.07a.5.5 0 0 0 .54-.02l2.85-1.89l2.56 1.46l-9.84 5.62l-1.95-1.1l3.79-2.54a.52.52 0 0 0-.03-.88l-3.63-2.07a.5.5 0 0 0-.54.02l-4.23 2.8l-3.26-1.85l9.85-5.63zm-9.91 6.78v5.11a.5.5 0 0 0 .26.45l3.62 2.07a.52.52 0 0 0 .78-.45v-4.5l2.08 1.17v11.26l-9.85-5.63V9.63zm7.78 3.85l9.85-5.63v9l-.52-.04a5.7 5.7 0 0 0-5.7 5.7v.2l-3.64 2.04zm4.66 9.04a4.67 4.67 0 0 1 9.33 0a4.67 4.67 0 0 1-4.66 4.66a4.67 4.67 0 0 1-4.67-4.66m4.73-.2l-.74 1.56c-.01 0-.32-.47-.68-1.05a8 8 0 0 0-.75-1.09a.6.6 0 0 0-.52 0q-.1.07-.44.63l-.34.57h-1.6v.9l1 .04c.98-.01 1.07-.01 1.16-.07q.1-.07.29-.39c.11-.18.21-.32.22-.3l.69 1.08q.68 1.08.77 1.1a.6.6 0 0 0 .53 0c.12-.07.02.12 1.18-2.31l.82-1.74l.08.13l.64 1.2c.64 1.2.62 1.16.74 1.23c.08.06.17.06 1.1.06h1v-.94h-1.54l-.76-1.4c-.94-1.76-.92-1.73-1.04-1.79a.7.7 0 0 0-.52.02c-.12.07-.1.04-1.29 2.56");
}

.t1kqrcbsn {
  fill: var(--svg-color--ea9d2d, #ea9d2d);
  d: path("m3 21.2l10.9 6.2V15L3 8.7z");
}

.t41vpchvv {
  fill: var(--svg-color--fbb540, #fbb540);
  d: path("M13.9 2.5L3 8.7L13.9 15v12.4l10.9-6.2V8.7z");
}
</style><g transform="translate(0 .15)scale(.98886)"><path class="t1kqrcbsn"/><path class="t41vpchvv"/><path class="gv-201b8r"/><circle class="epu15hb3t"/><path class="qv5jvsbxa"/><path class="eujns8b4p"/><path class="r0oagj41s"/></g>`,
		"fallback": "vscode-icons:file-type-bundlemon",
	});
}

export default Component;
