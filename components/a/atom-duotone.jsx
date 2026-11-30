import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ulvfk_bsb.css';
import '../../css/c/c9w9evh0k.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ulvfk_bsb"/><path class="c9w9evh0k"/><path class="cxjf4bc6z"/><path class="ulvfk_bsb"/><path class="c9w9evh0k"/></g>`,
		"fallback": "kineticons:atom-duotone",
	});
}

export default Component;
