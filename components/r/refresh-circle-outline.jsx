import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/l/ld-oracet.css';
import '../../css/y/yvro64bwf.css';
import '../../css/d/drvsk_b-l.css';
import '../../css/o/oinep1bvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="ld-oracet"/><path class="yvro64bwf"/><path class="drvsk_b-l"/><path class="oinep1bvd"/></g>`,
		"fallback": "fmicon:refresh-circle-outline",
	});
}

export default Component;
