import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/omgibtikw.css';
import '../../css/k/kyvw66bnf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="omgibtikw"/><path class="kyvw66bnf"/></g>`,
		"fallback": "fmicon:xrp-xrp-broken",
	});
}

export default Component;
