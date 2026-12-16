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
		"content": `<style>.d54mkwb4s {
  fill: var(--svg-color--779bd8, #779bd8);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.nxar23bvx {
  fill: var(--svg-color--fff, #fff);
  d: path("M26.07 16.54c0-1.78-1.58-3.06-3.26-3.06a3.14 3.14 0 0 0-3.13 2.67c-.02.17-.02.22-.02.39q0 1.41-.03 2.87a46 46 0 0 1 0 3.42c0 1.21-.87 2.03-2 2.03a2.04 2.04 0 0 1-2.05-2.03c.03-1.24 1.01-2.03 2.17-2.06h.01l1.18-.01v-1.67l-1.18.02a3.8 3.8 0 0 0-3.84 3.72a3.7 3.7 0 0 0 3.71 3.69a3.7 3.7 0 0 0 3.68-3.37l.01-2.39l1.46-.01c1.13.01 1.11-1.69-.01-1.66h-1.45l.02-.85l-.02-1.7c.02-.74.71-1.4 1.49-1.4s1.6.4 1.6 1.4l-.01.28a.84.84 0 1 0 1.64.24q.04-.29.04-.52");
}

.o9b0ugbgk {
  fill: var(--svg-color--779bd8, #779bd8);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.yuz3-8b0s {
  fill: var(--svg-color--51a2da, #51a2da);
  d: path("M10 19.99A10 10 0 1 1 20 30h-7.72A2.3 2.3 0 0 1 10 27.74z");
}
</style><path class="d54mkwb4s"/><path class="o9b0ugbgk"/><path class="yuz3-8b0s"/><path class="nxar23bvx"/>`,
		"fallback": "vscode-icons:folder-type-light-fedora-opened",
	});
}

export default Component;
