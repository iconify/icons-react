import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vtv5-0jlx.css';
import '../../css/u/u_r551b3y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vtv5-0jlx"/><path class="u_r551b3y"/></g>`,
		"fallback": "biskit:vote",
	});
}

export default Component;
