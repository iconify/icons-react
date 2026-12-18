import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/o37wshvaz.css';
import '../../css/u/ug3qz4b9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="o37wshvaz"/><path class="ug3qz4b9c"/></g>`,
		"fallback": "biskit:location-pin",
	});
}

export default Component;
