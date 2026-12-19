import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wxdzdlbgb.css';
import '../../css/m/mp7wzum8k.css';
import '../../css/g/gcmb4cchy.css';
import '../../css/f/f-wl0qbaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wxdzdlbgb"/><path class="mp7wzum8k"/><path class="gcmb4cchy"/><path class="f-wl0qbaw"/></g>`,
		"fallback": "fmicon:quote-down",
	});
}

export default Component;
