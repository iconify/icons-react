import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0dgs6bef.css';
import '../../css/d/ds9s9aczw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o0dgs6bef"/><path class="ds9s9aczw"/></g>`,
		"fallback": "nodo:store-plus",
	});
}

export default Component;
