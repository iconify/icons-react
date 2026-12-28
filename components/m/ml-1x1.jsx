import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z_r3fmb2d.css';
import '../../css/e/e--668byo.css';
import '../../css/l/laz6hpb4c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="z_r3fmb2d"/><path class="e--668byo"/><path class="laz6hpb4c"/></g>`,
		"fallback": "flag:ml-1x1",
	});
}

export default Component;
