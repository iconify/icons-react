import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q4ae_1jbz.css';
import '../../css/h/hk75hpkqb.css';
import '../../css/f/fupwr7r9n.css';
import '../../css/p/psgvd-bhp.css';
import '../../css/r/rk-h65n8z.css';
import '../../css/x/xunwqxp_t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q4ae_1jbz"/><path class="hk75hpkqb"/><path class="fupwr7r9n"/><path class="psgvd-bhp"/><path class="rk-h65n8z"/><path class="xunwqxp_t"/></g>`,
		"fallback": "fmicon:microphone-slash-outline",
	});
}

export default Component;
