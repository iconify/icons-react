import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_w9sfx5o.css';
import '../../css/f/f__nic5ty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_w9sfx5o"/><path class="f__nic5ty"/></g>`,
		"fallback": "fmicon:add-twotone",
	});
}

export default Component;
