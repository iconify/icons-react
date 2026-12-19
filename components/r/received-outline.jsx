import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/prenainyi.css';
import '../../css/t/tevo4bkth.css';
import '../../css/g/ghinm_brn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="prenainyi"/><path class="tevo4bkth"/><path class="ghinm_brn"/></g>`,
		"fallback": "fmicon:received-outline",
	});
}

export default Component;
