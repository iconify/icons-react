import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qslj6rb0h.css';
import '../../css/p/plfgmxc3u.css';
import '../../css/q/qz69nkhrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qslj6rb0h"/><path class="plfgmxc3u"/><line x1="12" x2="12" y1="2.75" y2="6"/><path class="qz69nkhrv"/></g>`,
		"fallback": "nodo:circus-tent",
	});
}

export default Component;
