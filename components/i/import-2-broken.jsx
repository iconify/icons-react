import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vwyuxfbjt.css';
import '../../css/w/w6v962x2h.css';
import '../../css/i/ib164qb-i.css';
import '../../css/o/ouo9rs0hc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vwyuxfbjt"/><path class="w6v962x2h"/><path class="ib164qb-i"/><path class="ouo9rs0hc"/></g>`,
		"fallback": "fmicon:import-2-broken",
	});
}

export default Component;
