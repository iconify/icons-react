import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/i-e6h1bup.css';
import '../../css/m/mkrn8lbjm.css';
import '../../css/y/y8koknbkr.css';
import '../../css/i/is8r5ibtx.css';
import '../../css/n/n8_cgwb7z.css';
import '../../css/n/ntanb0bfh.css';
import '../../css/t/tfhl3vbcj.css';
import '../../css/g/g5elltb_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="i-e6h1bup"/><path class="mkrn8lbjm"/><path class="y8koknbkr"/><path class="is8r5ibtx"/></g><path class="n8_cgwb7z"/><path class="ntanb0bfh"/><path class="tfhl3vbcj"/><path class="g5elltb_x"/></g>`,
		"fallback": "fmicon:card-duotone",
	});
}

export default Component;
