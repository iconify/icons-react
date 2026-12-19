import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/c/cgm3u_oxd.css';
import '../../css/u/u-mi8gbgr.css';
import '../../css/n/nmaaubc0l.css';
import '../../css/t/tmoiaaclw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="cgm3u_oxd"/><path class="u-mi8gbgr"/><path class="nmaaubc0l"/><path class="tmoiaaclw"/></g>`,
		"fallback": "fmicon:global-outline",
	});
}

export default Component;
