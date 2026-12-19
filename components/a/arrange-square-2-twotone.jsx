import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/u/unmb1bcmj.css';
import '../../css/p/p-8cveouu.css';
import '../../css/c/cg967q0dk.css';
import '../../css/i/i5r5n8jtg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="fj-6xh4wb"><path class="unmb1bcmj"/><path class="p-8cveouu"/><path class="cg967q0dk"/><path class="i5r5n8jtg"/></g></g>`,
		"fallback": "fmicon:arrange-square-2-twotone",
	});
}

export default Component;
