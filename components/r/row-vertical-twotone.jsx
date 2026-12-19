import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o_jj_nb7h.css';
import '../../css/r/rtajrtb_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o_jj_nb7h"/><path class="rtajrtb_b"/></g>`,
		"fallback": "fmicon:row-vertical-twotone",
	});
}

export default Component;
