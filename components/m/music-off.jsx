import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/w/wib74ubzc.css';
import '../../css/u/uh6di0wke.css';
import '../../css/o/ookxxl9rv.css';
import '../../css/z/zk4gu2baq.css';
import '../../css/s/smj8zhw0d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG7oIkc70U" x1="9" x2="15" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG7oIkc70U)" class="wib74ubzc"/><path class="uh6di0wke wm-s"/><path class="ookxxl9rv wm-shine"/><path class="wm-shine zk4gu2baq"/><path class="smj8zhw0d wm-shine"/></g>`,
		"fallback": "withicons-utsav:music-off",
	});
}

export default Component;
