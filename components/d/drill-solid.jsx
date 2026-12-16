import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dz_lscotn.css';
import '../../css/o/obovo5ble.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dz_lscotn wm-k"/><path class="obovo5ble wm-a"/></g>`,
		"fallback": "withicons:drill-solid",
	});
}

export default Component;
