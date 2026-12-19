import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hi1r23boa.css';
import '../../css/g/g4qxrw1_k.css';
import '../../css/x/xghmgwbew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hi1r23boa"/><path class="g4qxrw1_k"/><path class="xghmgwbew"/></g>`,
		"fallback": "fmicon:radar-2-broken",
	});
}

export default Component;
