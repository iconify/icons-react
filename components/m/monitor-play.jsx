import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/e/ehrx4ewvw.css';
import '../../css/a/a7ta2zbxb.css';
import '../../css/b/b8lzv33vx.css';
import '../../css/c/czk6vq1bv.css';
import '../../css/q/quov3vbpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGy062OcGH" x1="9.01" x2="15.01" y1="2.5" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="ehrx4ewvw wm-s"/><path fill="url(#SVGy062OcGH)" class="a7ta2zbxb"/><path class="b8lzv33vx wm-a"/><path class="czk6vq1bv wm-s"/><path class="quov3vbpd wm-shine"/></g>`,
		"fallback": "withicons-utsav:monitor-play",
	});
}

export default Component;
