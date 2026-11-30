import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y0_15_1dp.css';
import '../../css/e/egxoc4bxo.css';
import '../../css/s/sh-rzgbvs.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y0_15_1dp"/><path class="egxoc4bxo"/><path class="sh-rzgbvs"/><path class="ot8yzyb7e"/></g>`,
		"fallback": "kineticons:book-heart-filled",
	});
}

export default Component;
