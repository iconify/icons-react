import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/df0tbtqfy.css';
import '../../css/e/e-0n0ybuo.css';
import '../../css/y/ypwhm8bmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="df0tbtqfy"/><rect class="e-0n0ybuo"/><path class="ypwhm8bmj"/></g>`,
		"fallback": "nodo:focus-lock",
	});
}

export default Component;
