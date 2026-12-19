import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/mv4h7bc-p.css';
import '../../css/i/ikpt9qnfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="mv4h7bc-p"/><path class="ikpt9qnfj"/></g>`,
		"fallback": "fmicon:arrow-down-broken",
	});
}

export default Component;
