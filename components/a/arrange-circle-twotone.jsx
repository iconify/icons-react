import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/c/cg967q0dk.css';
import '../../css/i/i5r5n8jtg.css';
import '../../css/u/unmb1bcmj.css';
import '../../css/p/p-8cveouu.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="cg967q0dk"/><path class="i5r5n8jtg"/><path class="unmb1bcmj"/><path class="p-8cveouu"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:arrange-circle-twotone",
	});
}

export default Component;
