import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nl67q2crp.css';
import '../../css/v/v18c9fbau.css';
import '../../css/f/fmayadlbe.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="nl67q2crp"/><path class="v18c9fbau"/><path class="fmayadlbe"/></g>`,
		"fallback": "flag:hu-4x3",
	});
}

export default Component;
