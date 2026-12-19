import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ez8y7mbwl.css';
import '../../css/h/hzxdzgbrd.css';
import '../../css/w/w829if8bc.css';
import '../../css/d/d58xes95r.css';
import '../../css/f/ftta9ek4d.css';
import '../../css/v/v03_vwbvg.css';
import '../../css/o/o_q_946hq.css';
import '../../css/o/o7ifiabfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ez8y7mbwl"/><path class="hzxdzgbrd"/><path class="w829if8bc"/><path class="d58xes95r"/></g><path class="ftta9ek4d"/><path class="v03_vwbvg"/><path class="o_q_946hq"/><path class="o7ifiabfq"/></g>`,
		"fallback": "fmicon:search-status-2-duotone",
	});
}

export default Component;
