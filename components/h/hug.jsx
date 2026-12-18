import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wchg976yi.css';
import '../../css/d/deh_c4b1x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wchg976yi"/><path class="deh_c4b1x"/></g>`,
		"fallback": "nodo:hug",
	});
}

export default Component;
