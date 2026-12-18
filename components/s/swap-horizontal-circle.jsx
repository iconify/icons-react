import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uql-q0b_d.css';
import '../../css/i/ii-jn2boi.css';
import '../../css/u/u2ezt7w4c.css';
import '../../css/w/wn5infbgo.css';
import '../../css/h/ha_gvac0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uql-q0b_d"/><path class="ii-jn2boi"/><path class="u2ezt7w4c"/><path class="wn5infbgo"/><path class="ha_gvac0t"/></g>`,
		"fallback": "biskit:swap-horizontal-circle",
	});
}

export default Component;
