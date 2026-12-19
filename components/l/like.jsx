import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/qjsih_b2r.css';
import '../../css/b/bgn2402ta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="qjsih_b2r"/><path class="bgn2402ta"/></g>`,
		"fallback": "fmicon:like",
	});
}

export default Component;
