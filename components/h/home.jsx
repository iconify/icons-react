import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj_sli3za.css';
import '../../css/v/vohe0zb5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dj_sli3za"/><path class="vohe0zb5y"/></g>`,
		"fallback": "nodo:home",
	});
}

export default Component;
