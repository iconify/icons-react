import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wlhlrvnup.css';
import '../../css/l/l_9c-zvos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="wlhlrvnup"/><path class="l_9c-zvos"/></g>`,
		"fallback": "nodo:frame-rate",
	});
}

export default Component;
