import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/crk_gxa3y.css';
import '../../css/u/uk6zfc7mz.css';
import '../../css/m/m76oyylwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="crk_gxa3y"/><path class="uk6zfc7mz"/><path class="m76oyylwm"/></g>`,
		"fallback": "fmicon:receive-square-2-bulk",
	});
}

export default Component;
