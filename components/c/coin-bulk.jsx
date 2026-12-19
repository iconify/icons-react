import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/coyo_d80e.css';
import '../../css/q/q-1_qub4r.css';
import '../../css/u/up2wugy9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="coyo_d80e"/><path class="q-1_qub4r"/><path class="up2wugy9l"/></g>`,
		"fallback": "fmicon:coin-bulk",
	});
}

export default Component;
