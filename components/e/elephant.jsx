import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/otpx7sfge.css';
import '../../css/l/lkkc5-_gn.css';
import '../../css/a/as3pht0op.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="otpx7sfge"/><path class="lkkc5-_gn"/><circle class="as3pht0op"/></g>`,
		"fallback": "nodo:elephant",
	});
}

export default Component;
