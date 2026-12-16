import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pwp-q3z9f.css';
import '../../css/u/urmut1bsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="pwp-q3z9f secondary"/><path class="primary urmut1bsx"/></g>`,
		"fallback": "iconaut:file-share-off-duotone",
	});
}

export default Component;
