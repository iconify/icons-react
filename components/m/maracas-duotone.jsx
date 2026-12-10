import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qhwqoacjj.css';
import '../../css/j/janm92brc.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qhwqoacjj"/><path class="janm92brc"/></g>`,
		"fallback": "pullo:maracas-duotone",
	});
}

export default Component;
