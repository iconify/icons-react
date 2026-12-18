import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s8z5a1avz.css';
import '../../css/x/x-scfh0gm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s8z5a1avz"/><line x1="11.5" x2="13.44" y1="12.5" y2="10.56"/><path class="x-scfh0gm"/></g>`,
		"fallback": "nodo:trowel",
	});
}

export default Component;
