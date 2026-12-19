import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tj_5j0b4y.css';
import '../../css/e/edq6z1bxf.css';
import '../../css/m/mwwavcfja.css';
import '../../css/h/hb6djz-ma.css';
import '../../css/t/triwkbcyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tj_5j0b4y"/><path class="edq6z1bxf"/><path class="mwwavcfja"/><path class="hb6djz-ma"/><path class="triwkbcyq"/></g>`,
		"fallback": "fmicon:magicpen-twotone",
	});
}

export default Component;
