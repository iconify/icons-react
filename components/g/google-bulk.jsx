import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qy4lucbeq.css';
import '../../css/l/lbhn075ou.css';
import '../../css/c/cnv39kwqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qy4lucbeq"/><path class="lbhn075ou"/><path class="cnv39kwqi"/></g>`,
		"fallback": "fmicon:google-bulk",
	});
}

export default Component;
