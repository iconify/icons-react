import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/leivs_bsx.css';
import '../../css/k/kowq69b8h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="leivs_bsx"/><path class="kowq69b8h"/></g>`,
		"fallback": "nodo:banana",
	});
}

export default Component;
