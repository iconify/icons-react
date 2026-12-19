import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mbn1q90il.css';
import '../../css/r/rvs85tbwy.css';
import '../../css/m/m56ozq12f.css';
import '../../css/g/g5g8-36hl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mbn1q90il"/><path class="rvs85tbwy"/><path class="m56ozq12f"/><path class="g5g8-36hl"/></g>`,
		"fallback": "fmicon:house-2-bulk",
	});
}

export default Component;
