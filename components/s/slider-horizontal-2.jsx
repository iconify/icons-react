import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/moa-qlytm.css';
import '../../css/m/m_4f5qb7u.css';
import '../../css/g/g62696bgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="moa-qlytm"/><path class="m_4f5qb7u"/><path class="g62696bgb"/></g>`,
		"fallback": "fmicon:slider-horizontal-2",
	});
}

export default Component;
