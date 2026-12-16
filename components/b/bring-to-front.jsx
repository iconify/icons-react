import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xmt8jsk6z.css';
import '../../css/f/frr5ygbjs.css';
import '../../css/z/zge3vhbxg.css';
import '../../css/t/t431kurqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow xmt8jsk6z"/><path class="frr5ygbjs"/><path class="zge3vhbxg"/><path class="t431kurqp"/></g>`,
		"fallback": "withicons-retro:bring-to-front",
	});
}

export default Component;
