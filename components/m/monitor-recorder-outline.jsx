import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gkxa_9bof.css';
import '../../css/e/epolo9gyz.css';
import '../../css/u/uwaav3b3s.css';
import '../../css/o/oboa75qln.css';
import '../../css/d/dpsu-3toc.css';
import '../../css/o/obrqfq5mh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gkxa_9bof"/><path class="epolo9gyz"/><path class="uwaav3b3s"/><path class="oboa75qln"/><path class="dpsu-3toc"/><path class="obrqfq5mh"/></g>`,
		"fallback": "fmicon:monitor-recorder-outline",
	});
}

export default Component;
