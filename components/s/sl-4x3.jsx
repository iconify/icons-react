import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/erzlzhdvh.css';
import '../../css/i/ictwwwp8x.css';
import '../../css/l/ly7o-mvxj.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="erzlzhdvh"/><path class="ictwwwp8x"/><path class="ly7o-mvxj"/></g>`,
		"fallback": "flag:sl-4x3",
	});
}

export default Component;
