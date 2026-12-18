import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h835spbdu.css';
import '../../css/s/srjl37uvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h835spbdu"/><path class="srjl37uvw"/></g>`,
		"fallback": "nodo:model-training",
	});
}

export default Component;
