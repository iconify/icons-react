import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qc5untb6j.css';
import '../../css/r/r0uhqkb4t.css';
import '../../css/f/f-4zqobgj.css';
import '../../css/e/ehkjgm_-a.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/u/ukwicpx6y.css';
import '../../css/t/t5uaqpbdt.css';
import '../../css/d/dk1p4wb1a.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qc5untb6j"/><path class="r0uhqkb4t"/><path class="f-4zqobgj"/><path class="ehkjgm_-a"/><path class="e4huvq9ck"/></g><path class="ukwicpx6y"/><path class="t5uaqpbdt"/><path class="dk1p4wb1a"/><path class="nj5_1jday"/></g>`,
		"fallback": "fmicon:lock-slash-duotone",
	});
}

export default Component;
