import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/onsodzbcy.css';
import '../../css/q/qum46qb5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="onsodzbcy"/><path class="qum46qb5v"/></g>`,
		"fallback": "nodo:hazard-lights",
	});
}

export default Component;
