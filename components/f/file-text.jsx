import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/m/mzn45ebll.css';
import '../../css/y/ydv3ktn9w.css';
import '../../css/i/i6j_9ebez.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="mzn45ebll"/><path class="ydv3ktn9w"/><path class="i6j_9ebez"/></g>`,
		"fallback": "kubai-duotone:file-text",
	});
}

export default Component;
