import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jwzux1bur.css';
import '../../css/j/jbeqiyznr.css';
import '../../css/y/yoj9ifb6z.css';
import '../../css/f/fsic99bws.css';
import '../../css/l/lraw5_e-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jwzux1bur"/><path class="jbeqiyznr"/><path class="yoj9ifb6z"/><path class="fsic99bws"/><path class="lraw5_e-b"/></g>`,
		"fallback": "fmicon:gas-station-broken",
	});
}

export default Component;
