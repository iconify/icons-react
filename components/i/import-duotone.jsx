import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tvbjsxrsv.css';
import '../../css/c/c9d511bhy.css';
import '../../css/i/ivo66eb1p.css';
import '../../css/n/n268ihbam.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tvbjsxrsv"/><path class="c9d511bhy"/><path class="ivo66eb1p"/><path class="n268ihbam"/></g>`,
		"fallback": "kineticons:import-duotone",
	});
}

export default Component;
