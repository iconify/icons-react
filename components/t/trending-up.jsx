import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/phwe5rzrs.css';
import '../../css/f/fv3d78vkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="phwe5rzrs"/><path class="fv3d78vkw"/></g>`,
		"fallback": "nodo:trending-up",
	});
}

export default Component;
