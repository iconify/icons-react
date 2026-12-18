import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gx1pj4l5p.css';
import '../../css/d/dvzrrbx0z.css';
import '../../css/s/sqj-z4bqw.css';
import '../../css/v/vtafy-bzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gx1pj4l5p"/><path class="dvzrrbx0z"/><circle class="sqj-z4bqw"/><circle class="vtafy-bzc"/></g>`,
		"fallback": "nodo:shampoo",
	});
}

export default Component;
