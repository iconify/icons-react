import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n-59z6o_h.css';
import '../../css/c/cietdac1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="n-59z6o_h"/><line x1="3" x2="3" y1="7" y2="17"/><line x1="21" x2="21" y1="7" y2="17"/><path class="cietdac1a"/></g>`,
		"fallback": "nodo:slideshow",
	});
}

export default Component;
