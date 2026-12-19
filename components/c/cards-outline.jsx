import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tysi1vb9p.css';
import '../../css/v/vtd711-4r.css';
import '../../css/e/epg4l7b7q.css';
import '../../css/q/q1fchybkh.css';
import '../../css/w/w_l2ubxrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tysi1vb9p"/><path class="vtd711-4r"/><path class="epg4l7b7q"/><path class="q1fchybkh"/><path class="w_l2ubxrg"/></g>`,
		"fallback": "fmicon:cards-outline",
	});
}

export default Component;
