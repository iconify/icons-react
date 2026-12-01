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
		"content": `<style>.es9927rvy {
  fill: var(--svg-color--f17b36, #f17b36);
  d: path("M10.12 16.37a1.47 1.47 0 1 0 1.52 1.47a1.5 1.5 0 0 0-1.52-1.47");
}

.k6bqnvd4y {
  fill: var(--svg-color--d06e35, #d06e35);
  d: path("m21.12 8.34l.83-2.9a1.64 1.64 0 0 0 1.53-1.61a1.67 1.67 0 0 0-3.35 0a1.6 1.6 0 0 0 .81 1.38l-.82 2.85a18 18 0 0 0-4.3-.53l-.38.15v22.08l.37.11c2.2 0 11.85-6.44 11.88-13.35c0-4.96-3.4-7.18-6.57-8.18");
}

.pr3-x4btq {
  fill: var(--svg-color--fff, #fff);
  d: path("M18.8 22.56c-1.88-2.91-1.1-9.68 3.83-10.64a3.2 3.2 0 0 1 3.48 2.55c1.23 4.03-6 9.68-7.31 8.09");
}

.rryyl4vpe {
  fill: var(--svg-color--fff, #fff);
  d: path("M22.2 17.69a.37.37 0 1 1 .39-.38a.4.4 0 0 1-.39.38");
}

.s9hi64b8w {
  fill: var(--svg-color--f17b36, #f17b36);
  d: path("m11.48 8.13l-.81-2.96a1.6 1.6 0 0 0 .77-1.37a1.67 1.67 0 0 0-3.34 0a1.64 1.64 0 0 0 1.66 1.62l.82 2.97C7.4 9.4 3.96 11.64 3.96 16.52c.07 7.05 9.65 13.36 11.85 13.36V7.52a19 19 0 0 0-4.33.6");
}

.u06m2rbfk {
  fill: var(--svg-color--d06e35, #d06e35);
  d: path("M21.75 16.33a1.47 1.47 0 1 0 1.52 1.47a1.5 1.5 0 0 0-1.52-1.47");
}

.ud52yd8dw {
  fill: var(--svg-color--fff, #fff);
  d: path("M13.16 22.56c-1.32 1.6-8.54-4.06-7.32-8.1a3.2 3.2 0 0 1 3.5-2.54c4.91.96 5.7 7.73 3.82 10.64");
}

.w2ctz_mvo {
  fill: var(--svg-color--fff, #fff);
  d: path("M9.66 17.73a.37.37 0 1 1 .39-.37a.4.4 0 0 1-.39.37");
}
</style><path class="k6bqnvd4y"/><path class="pr3-x4btq"/><path class="u06m2rbfk"/><path class="rryyl4vpe"/><path class="s9hi64b8w"/><path class="ud52yd8dw"/><path class="es9927rvy"/><path class="w2ctz_mvo"/>`,
		"fallback": "vscode-icons:file-type-platformio",
	});
}

export default Component;
