import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/saw49powp.css';
import '../../css/v/vrrvg_b0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="saw49powp"/><path class="vrrvg_b0b"/></g>`,
		"fallback": "fmicon:home-twotone",
	});
}

export default Component;
