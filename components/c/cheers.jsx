import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pjdyi5vmr.css';
import '../../css/z/zbd2jdbgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pjdyi5vmr"/><path class="zbd2jdbgl"/></g>`,
		"fallback": "nodo:cheers",
	});
}

export default Component;
