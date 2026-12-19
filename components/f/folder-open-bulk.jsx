import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qcm4ixbbs.css';
import '../../css/c/c7lfucbec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qcm4ixbbs"/><path class="c7lfucbec"/></g>`,
		"fallback": "fmicon:folder-open-bulk",
	});
}

export default Component;
