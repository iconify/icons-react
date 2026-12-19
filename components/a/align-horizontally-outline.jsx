import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ublmlfb3l.css';
import '../../css/s/sagvvcbjm.css';
import '../../css/i/in1_mmlsm.css';
import '../../css/j/jyhfuodjv.css';
import '../../css/k/kony9tbqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ublmlfb3l"/><path class="sagvvcbjm"/><path class="in1_mmlsm"/><path class="jyhfuodjv"/><path class="kony9tbqo"/></g>`,
		"fallback": "fmicon:align-horizontally-outline",
	});
}

export default Component;
