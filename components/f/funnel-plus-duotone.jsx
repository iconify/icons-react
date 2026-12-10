import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i_rr9c7ks.css';
import '../../css/s/sg5n1bqov.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i_rr9c7ks"/><path class="sg5n1bqov"/></g>`,
		"fallback": "pullo:funnel-plus-duotone",
	});
}

export default Component;
