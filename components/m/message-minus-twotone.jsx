import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/h/hsvkxub3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vx2-p1bjy"/><path class="hsvkxub3v"/></g>`,
		"fallback": "fmicon:message-minus-twotone",
	});
}

export default Component;
