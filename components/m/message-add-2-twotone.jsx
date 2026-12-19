import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/o/ob17gsmwh.css';
import '../../css/l/l3z3rr2xs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vx2-p1bjy"/><g class="fj-6xh4wb"><path class="ob17gsmwh"/><path class="l3z3rr2xs"/></g></g>`,
		"fallback": "fmicon:message-add-2-twotone",
	});
}

export default Component;
