import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pc1uz2enc.css';
import '../../css/v/v5tbn8b2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pc1uz2enc"/><path class="v5tbn8b2w"/></g>`,
		"fallback": "nodo:stomach",
	});
}

export default Component;
