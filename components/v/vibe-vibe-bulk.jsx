import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yr1q2-bpm.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/e/end9zsdfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yr1q2-bpm"/><path class="ap2ilbblh"/><path class="end9zsdfo"/></g>`,
		"fallback": "fmicon:vibe-vibe-bulk",
	});
}

export default Component;
