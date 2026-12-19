import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lkphofbls.css';
import '../../css/i/iv5ll0bhg.css';
import '../../css/h/hw9s-bb0x.css';
import '../../css/t/tg6g3p1gz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="lkphofbls"/><path class="iv5ll0bhg"/><path class="hw9s-bb0x"/><path class="tg6g3p1gz"/></g>`,
		"fallback": "fmicon:smart-car-bold",
	});
}

export default Component;
