import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/szy_o7b0j.css';
import '../../css/o/oltl8zbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="szy_o7b0j"/><path class="oltl8zbyo"/><line x1="3.25" x2="12.75" y1="14" y2="5.25"/></g>`,
		"fallback": "nodo:javelin",
	});
}

export default Component;
