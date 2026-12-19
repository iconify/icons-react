import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zzbc-l-9l.css';
import '../../css/h/hq1mpsbbf.css';
import '../../css/v/vv3pd41wg.css';
import '../../css/g/glwwmsgdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zzbc-l-9l"/><path class="hq1mpsbbf"/><path class="vv3pd41wg"/><path class="glwwmsgdz"/></g>`,
		"fallback": "fmicon:computing-bulk",
	});
}

export default Component;
