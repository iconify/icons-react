import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lomiqkblr.css';
import '../../css/g/gor8febhn.css';
import '../../css/q/q0c4ilbce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lomiqkblr"/><path class="gor8febhn"/><path class="q0c4ilbce"/></g>`,
		"fallback": "fmicon:video",
	});
}

export default Component;
