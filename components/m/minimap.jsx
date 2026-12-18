import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/b/bw8r3drji.css';
import '../../css/a/aqdp_gpev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><rect class="bw8r3drji"/><rect class="aqdp_gpev"/></g>`,
		"fallback": "nodo:minimap",
	});
}

export default Component;
