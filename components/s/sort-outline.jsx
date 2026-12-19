import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rz4hnef2i.css';
import '../../css/q/qcu6sccni.css';
import '../../css/b/bsr8fls5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rz4hnef2i"/><path class="qcu6sccni"/><path class="bsr8fls5p"/></g>`,
		"fallback": "fmicon:sort-outline",
	});
}

export default Component;
