import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mkiykccrt.css';
import '../../css/g/gkep5w8rz.css';
import '../../css/q/q6m1wxblf.css';
import '../../css/f/f13foxbvw.css';
import '../../css/s/stq8y9bih.css';
import '../../css/v/vo-dl8ipu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="mkiykccrt wm-shadow"/><path class="gkep5w8rz wm-shadow"/><path class="q6m1wxblf"/><path class="f13foxbvw"/><path class="stq8y9bih"/><path class="vo-dl8ipu"/></g>`,
		"fallback": "withicons-brutal:grape",
	});
}

export default Component;
