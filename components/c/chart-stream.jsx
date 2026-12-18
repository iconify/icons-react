import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fr49e_bvz.css';
import '../../css/w/wyrdhfihv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fr49e_bvz"/><path class="wyrdhfihv"/></g>`,
		"fallback": "nodo:chart-stream",
	});
}

export default Component;
