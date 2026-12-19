import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/akf-8bbra.css';
import '../../css/t/t_4y7fbue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="akf-8bbra"/><path class="t_4y7fbue"/></g>`,
		"fallback": "fmicon:transaction-minus-twotone",
	});
}

export default Component;
