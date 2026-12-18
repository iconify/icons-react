import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_7sm7bxx.css';
import '../../css/y/yt6f7r3pm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y_7sm7bxx"/><path class="yt6f7r3pm"/></g>`,
		"fallback": "biskit:backspace",
	});
}

export default Component;
