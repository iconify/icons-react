import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/i/i8cdivf8c.css';
import '../../css/d/de9gu_b1y.css';
import '../../css/h/ham0q6h3y.css';
import '../../css/s/sr4if8bfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><circle class="i8cdivf8c"/><circle class="de9gu_b1y"/><circle class="ham0q6h3y"/><circle class="sr4if8bfm"/></g>`,
		"fallback": "nodo:stove",
	});
}

export default Component;
