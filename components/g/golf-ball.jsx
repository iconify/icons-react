import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ua36z6mem.css';
import '../../css/j/j9f1hptqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ua36z6mem"/><path class="j9f1hptqg"/><line x1="12" x2="12" y1="19.5" y2="21"/></g>`,
		"fallback": "nodo:golf-ball",
	});
}

export default Component;
