import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/du6409b5j.css';
import '../../css/i/irlx-hbcz.css';
import '../../css/e/e07p55bmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="du6409b5j"/><rect class="irlx-hbcz"/><path class="e07p55bmu"/><line x1="9.25" x2="11.75" y1="17.75" y2="15.25"/></g>`,
		"fallback": "nodo:compost",
	});
}

export default Component;
