import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y4vbfo6ms.css';
import '../../css/x/xic429iub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary y4vbfo6ms"/><path class="primary xic429iub"/></g>`,
		"fallback": "iconaut:wallet-off-duotone",
	});
}

export default Component;
