import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ehv63zb4k.css';
import '../../css/k/kuwdtqbjv.css';
import '../../css/s/sy5peybxn.css';
import '../../css/l/l98m7eb5o.css';
import '../../css/n/n-jfcm35e.css';
import '../../css/z/zgvracbzf.css';
import '../../css/c/cgxzdtbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ehv63zb4k"/><path class="kuwdtqbjv"/><path class="sy5peybxn"/><path class="l98m7eb5o"/><path class="n-jfcm35e"/><path class="zgvracbzf"/><path class="cgxzdtbun"/></g>`,
		"fallback": "fmicon:calendar-2-outline",
	});
}

export default Component;
