import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ewqzovghn.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/r/ruhns1b5h.css';
import '../../css/k/kev74fb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ewqzovghn"/><path class="h7wqe9wcf"/><path class="ruhns1b5h"/><path class="kev74fb5c"/></g>`,
		"fallback": "biskit:money-check",
	});
}

export default Component;
