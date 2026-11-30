import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fihz9yidg.css';
import '../../css/c/cfz25mbev.css';
import '../../css/u/u9cr9bcye.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fihz9yidg"/><path class="cfz25mbev"/><path class="u9cr9bcye"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:earbuds-off",
	});
}

export default Component;
