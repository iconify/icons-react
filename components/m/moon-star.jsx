import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jtr5nfb2d.css';
import '../../css/z/zw6phjb3m.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jtr5nfb2d"/><path class="zw6phjb3m"/></g>`,
		"fallback": "kubai-duotone:moon-star",
	});
}

export default Component;
