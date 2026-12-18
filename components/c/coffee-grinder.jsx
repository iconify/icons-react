import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbylwrb-u.css';
import '../../css/v/vrbbmcbmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="vbylwrb-u"/><path class="vrbbmcbmw"/><line x1="9.5" x2="14.5" y1="16.25" y2="16.25"/></g>`,
		"fallback": "nodo:coffee-grinder",
	});
}

export default Component;
