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
		"content": `<style>.czcesovqb {
  d: path("M16.5 10.58c1.15 2.96 2.4 5.82 3.54 8.68c-.29-.19-.57-.47-.86-.66c-1.43-1.15-2.87-2.2-4.3-3.35c-.1-.1-.19-.1-.1-.28a53 53 0 0 1 1.73-4.4");
}

.d-9fm2v1w {
  fill: var(--svg-color--fff, #fff);
  d: path("M14.03 16.78c-.39 1.05-.86 2.1-1.25 3.15a32 32 0 0 0-1.05 2.67a.4.4 0 0 1-.28.1H9.54c0-.1.1-.2.1-.29c2-4.68 3.91-9.45 5.92-14.13c.28-.57.67-.86 1.24-.67a.9.9 0 0 1 .57.58c.57 1.33 1.15 2.77 1.72 4.1l3.72 8.88a3 3 0 0 1 .1.86a.98.98 0 0 1-1.53.67a14 14 0 0 1-1.24-.96c-2-1.62-4-3.15-5.92-4.77c-.1-.19-.1-.19-.2-.19m2.49-6.2a61 61 0 0 1-1.82 4.39c-.1.1 0 .19.1.28c1.43 1.15 2.86 2.2 4.3 3.35c.29.19.57.47.86.66a754 754 0 0 1-3.44-8.68");
}

.fjnxe6liy {
  d: path("M16.22 29.76a13.8 13.8 0 1 1 .2-27.58a13.8 13.8 0 0 1-.2 27.58m-2.2-12.98c.1.1.1.1.2.1c2 1.62 4 3.14 5.92 4.77a11 11 0 0 0 1.24.95a.98.98 0 0 0 1.52-.66a2 2 0 0 0-.1-.67l-3.71-8.88c-.57-1.34-1.15-2.77-1.72-4.1a.9.9 0 0 0-.57-.58c-.57-.19-.96.1-1.24.67c-2 4.68-3.92 9.45-5.92 14.13c0 .1-.1.2-.1.29h1.9c.2 0 .2-.1.3-.2c.38-.85.66-1.8 1.05-2.66a31 31 0 0 1 1.24-3.16");
}
</style><path class="fjnxe6liy"/><path class="d-9fm2v1w"/><path class="czcesovqb"/>`,
		"fallback": "vscode-icons:file-type-ansible",
	});
}

export default Component;
