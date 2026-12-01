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
		"content": `<style>.n4pe6hzsb {
  fill: var(--svg-color--99b8c4, #99b8c4);
  d: path("m27.03 24.82l.36-.36c1.67.05 1.7 0 1.77-.18l.46-1.12l.03-.1l-.04-.1c-.02-.05-.08-.2-1.12-1.2v-.52c1.2-1.16 1.18-1.22 1.11-1.39l-.46-1.13c-.07-.17-.1-.24-1.75-.19l-.37-.37a8 8 0 0 0-.05-1.65l-.05-.1l-1.2-.52c-.17-.08-.23-.11-1.36 1.12l-.5-.01c-1.17-1.24-1.22-1.22-1.4-1.15l-1.1.45c-.18.07-.24.1-.18 1.79l-.36.35c-1.67-.05-1.69 0-1.77.18l-.46 1.11l-.03.11l.04.1c.02.04.07.19 1.12 1.19v.52c-1.2 1.16-1.18 1.22-1.1 1.4l.45 1.13c.07.17.1.23 1.75.19l.37.37a8 8 0 0 0 .05 1.65l.05.1l1.2.53c.17.08.23.1 1.36-1.12h.5c1.17 1.25 1.23 1.22 1.4 1.15l1.1-.45c.18-.07.24-.1.17-1.78m-4.76-2.62a2 2 0 1 1 2.6 1.13a2 2 0 0 1-2.6-1.13");
}

.vig4pie1n {
  fill: none;
  stroke: var(--svg-color--000, #000);
  stroke-width: var(--svg-stroke-width--1-99px, 1.99px);
  d: path("M3.06 2.81L16 27.7L28.94 2.8M10.03 15.75h11.94");
}
</style><path class="vig4pie1n"/><path class="n4pe6hzsb"/>`,
		"fallback": "vscode-icons:file-type-light-leanconfig",
	});
}

export default Component;
