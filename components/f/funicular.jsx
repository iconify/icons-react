import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1ldhql8u.css';
import '../../css/f/ftwc-119v.css';
import '../../css/p/p1uv79bxg.css';
import '../../css/p/pd0l9uvxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3" x2="21" y1="20.75" y2="10"/><path class="c1ldhql8u"/><path class="ftwc-119v"/><circle class="p1uv79bxg"/><circle class="pd0l9uvxt"/></g>`,
		"fallback": "nodo:funicular",
	});
}

export default Component;
