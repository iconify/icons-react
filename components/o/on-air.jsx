import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wjdxlc6cl.css';
import '../../css/h/hj0tggb9a.css';
import '../../css/d/dcgw77bis.css';
import '../../css/t/ty3s97b8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wjdxlc6cl"/><path class="hj0tggb9a"/><circle class="dcgw77bis"/><path class="ty3s97b8g"/></g>`,
		"fallback": "nodo:on-air",
	});
}

export default Component;
