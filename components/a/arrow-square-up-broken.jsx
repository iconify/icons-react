import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f0jxnpbln.css';
import '../../css/q/qc0mn7hqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f0jxnpbln"/><path class="qc0mn7hqn"/></g>`,
		"fallback": "fmicon:arrow-square-up-broken",
	});
}

export default Component;
