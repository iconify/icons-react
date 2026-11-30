import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ilv7wotrm.css';
import '../../css/q/qyyccrowb.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ilv7wotrm"/><path class="qyyccrowb"/></g>`,
		"fallback": "kubai-duotone:tent",
	});
}

export default Component;
