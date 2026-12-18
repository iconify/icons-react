import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rlaxwhb8g.css';
import '../../css/i/i6913nb_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rlaxwhb8g"/><path class="i6913nb_s"/></g>`,
		"fallback": "nodo:glacier",
	});
}

export default Component;
