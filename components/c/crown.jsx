import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i7bqv69zd.css';
import '../../css/b/bp59tvn-p.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i7bqv69zd"/><path class="bp59tvn-p"/></g>`,
		"fallback": "kubai-duotone:crown",
	});
}

export default Component;
