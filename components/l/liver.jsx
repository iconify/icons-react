import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u81vhnb-j.css';
import '../../css/s/sor3d462h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u81vhnb-j"/><path class="sor3d462h"/></g>`,
		"fallback": "nodo:liver",
	});
}

export default Component;
