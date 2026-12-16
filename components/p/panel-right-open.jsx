import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hu7aizyag.css';
import '../../css/w/ws-eb1b7h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hu7aizyag"/><path class="ws-eb1b7h"/></g>`,
		"fallback": "hugeicons:panel-right-open",
	});
}

export default Component;
