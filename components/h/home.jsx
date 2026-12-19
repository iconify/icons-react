import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9iyilb9a.css';
import '../../css/v/vrrvg_b0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y9iyilb9a"/><path class="vrrvg_b0b"/></g>`,
		"fallback": "fmicon:home",
	});
}

export default Component;
