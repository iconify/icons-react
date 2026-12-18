import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i4p63hl0u.css';
import '../../css/v/veh75nbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i4p63hl0u"/><path class="veh75nbwd"/></g>`,
		"fallback": "nodo:pipe-wrench",
	});
}

export default Component;
