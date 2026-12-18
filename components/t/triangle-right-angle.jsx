import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n6n_gmbvi.css';
import '../../css/f/fmytvcaqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n6n_gmbvi"/><path class="fmytvcaqi"/></g>`,
		"fallback": "nodo:triangle-right-angle",
	});
}

export default Component;
