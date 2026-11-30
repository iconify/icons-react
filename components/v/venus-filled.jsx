import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x9chqz2wy.css';
import '../../css/w/w9hlx7bwi.css';
import '../../css/m/m-t_dfbvg.css';
import '../../css/e/eob2zbc5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="x9chqz2wy"/><path class="w9hlx7bwi"/><path class="m-t_dfbvg"/><path class="eob2zbc5p"/></g>`,
		"fallback": "kineticons:venus-filled",
	});
}

export default Component;
