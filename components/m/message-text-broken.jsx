import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r7izizjde.css';
import '../../css/q/qgrv6zbne.css';
import '../../css/y/ys-_42b8r.css';
import '../../css/c/c0gypbb3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r7izizjde"/><path class="qgrv6zbne"/><path class="ys-_42b8r"/><path class="c0gypbb3b"/></g>`,
		"fallback": "fmicon:message-text-broken",
	});
}

export default Component;
