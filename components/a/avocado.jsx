import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/irdulnd0z.css';
import '../../css/l/l7x8e9b8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="irdulnd0z"/><circle class="l7x8e9b8y"/></g>`,
		"fallback": "nodo:avocado",
	});
}

export default Component;
