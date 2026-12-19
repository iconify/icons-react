import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t_0byfoup.css';
import '../../css/f/f_lg2lbcd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t_0byfoup"/><path class="f_lg2lbcd"/><path class="f_lg2lbcd"/></g>`,
		"fallback": "fmicon:archive-archive-twotone",
	});
}

export default Component;
