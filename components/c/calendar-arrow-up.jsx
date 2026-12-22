import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/ee88817to.css';
import '../../css/z/z79y-digy.css';
import '../../css/q/q4fol6brd.css';
import '../../css/x/x66kscbvb.css';
import '../../css/r/rfa_i5plu.css';
import '../../css/a/ac40m1b7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ee88817to"/><path class="z79y-digy"/><path class="q4fol6brd"/><path class="x66kscbvb"/><path class="rfa_i5plu"/><path class="ac40m1b7c"/></g>`,
		"fallback": "matita:calendar-arrow-up",
	});
}

export default Component;
