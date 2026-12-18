import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2d6i7bkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v2d6i7bkz"/><line x1="5" x2="5" y1="19.5" y2="21"/><line x1="19" x2="19" y1="19.5" y2="21"/></g>`,
		"fallback": "nodo:sofa",
	});
}

export default Component;
