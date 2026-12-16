import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/exef314my.css';
import '../../css/e/e52oecbrc.css';
import '../../css/n/n3smwueha.css';
import '../../css/u/u4d7tbccr.css';
import '../../css/u/ulwd6ab2d.css';
import '../../css/r/r83jdxbbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="exef314my wm-shadow"/><path class="e52oecbrc"/><path class="n3smwueha"/><path class="u4d7tbccr"/><path class="ulwd6ab2d"/><path class="r83jdxbbd wm-a"/></g>`,
		"fallback": "withicons-retro:dholak",
	});
}

export default Component;
