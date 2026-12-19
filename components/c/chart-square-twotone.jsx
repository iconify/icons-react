import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/h/h2s29pdfv.css';
import '../../css/f/f11hnv8eg.css';
import '../../css/i/i5t2zabqv.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="h2s29pdfv"/><path class="f11hnv8eg"/><path class="i5t2zabqv"/></g><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:chart-square-twotone",
	});
}

export default Component;
