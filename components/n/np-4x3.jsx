import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/uzb85gret.css';
import '../../css/y/y18qhlv8k.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="uzb85gret"/><path class="y18qhlv8k"/></g>`,
		"fallback": "flag:np-4x3",
	});
}

export default Component;
