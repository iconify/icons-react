import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/f/fhr_90i3h.css';
import '../../css/d/dw-ts3b7u.css';
import '../../css/d/dh05qjbqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="fhr_90i3h"/><path class="dw-ts3b7u"/><path class="dh05qjbqy"/></g>`,
		"fallback": "fmicon:direct",
	});
}

export default Component;
