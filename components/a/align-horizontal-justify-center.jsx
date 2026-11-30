import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mtmwj7x7k.css';
import '../../css/h/hd0ftfxkw.css';
import '../../css/a/af2wjebts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mtmwj7x7k"/><path class="hd0ftfxkw"/><path class="af2wjebts"/></g>`,
		"fallback": "iconaut:align-horizontal-justify-center",
	});
}

export default Component;
