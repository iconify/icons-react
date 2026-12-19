import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/c/cgez51bru.css';
import '../../css/q/qha2xmbob.css';
import '../../css/q/qtoj5ih5j.css';
import '../../css/c/cygwotbhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="cgez51bru"/><path class="qha2xmbob"/><path class="qtoj5ih5j"/><path class="cygwotbhb"/></g>`,
		"fallback": "fmicon:grid-1-broken",
	});
}

export default Component;
