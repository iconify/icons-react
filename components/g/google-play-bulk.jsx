import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jmswn-sji.css';
import '../../css/z/zspmaqbkr.css';
import '../../css/w/w30s65b0m.css';
import '../../css/d/dwos_jbqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jmswn-sji"/><path class="zspmaqbkr"/><path class="w30s65b0m"/><path class="dwos_jbqr"/></g>`,
		"fallback": "fmicon:google-play-bulk",
	});
}

export default Component;
