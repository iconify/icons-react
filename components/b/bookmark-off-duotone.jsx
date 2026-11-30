import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cpy-b-baf.css';
import '../../css/e/eft8z1b5u.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/r/rnh7ambao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cpy-b-baf"/><path class="eft8z1b5u"/><path class="sxs-rfblv"/><path class="rnh7ambao"/></g>`,
		"fallback": "kineticons:bookmark-off-duotone",
	});
}

export default Component;
