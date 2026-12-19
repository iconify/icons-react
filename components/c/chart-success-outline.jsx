import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qf5mjib5k.css';
import '../../css/l/lx2lhmxot.css';
import '../../css/z/z111jibvm.css';
import '../../css/m/mh12c0r9k.css';
import '../../css/n/nrlzwbbeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qf5mjib5k"/><path class="qf5mjib5k"/><path class="lx2lhmxot"/><path class="z111jibvm"/><path class="qf5mjib5k"/><path class="mh12c0r9k"/><path class="nrlzwbbeb"/></g>`,
		"fallback": "fmicon:chart-success-outline",
	});
}

export default Component;
