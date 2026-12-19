import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u0ylfxpfu.css';
import '../../css/p/pmanfdbqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u0ylfxpfu"/><path class="pmanfdbqh"/></g>`,
		"fallback": "fmicon:message-square-broken",
	});
}

export default Component;
