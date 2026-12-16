import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gluei1u6z.css';
import '../../css/p/px_pli03q.css';
import '../../css/v/viyw8nugx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gluei1u6z wm-k"/><path class="px_pli03q wm-a"/><path class="viyw8nugx wm-a"/></g>`,
		"fallback": "withicons:fishing-rod-gloss",
	});
}

export default Component;
