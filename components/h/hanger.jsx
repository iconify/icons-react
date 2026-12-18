import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ypz5q_0_w.css';
import '../../css/u/uv9jxqyic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ypz5q_0_w"/><path class="uv9jxqyic"/></g>`,
		"fallback": "biskit:hanger",
	});
}

export default Component;
