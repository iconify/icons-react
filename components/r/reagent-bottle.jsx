import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gikd_zb_s.css';
import '../../css/q/q-4yfkbqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gikd_zb_s"/><line x1="9" x2="15" y1="6" y2="6"/><rect class="q-4yfkbqb"/></g>`,
		"fallback": "nodo:reagent-bottle",
	});
}

export default Component;
