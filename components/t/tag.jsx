import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vw9tvi75k.css';
import '../../css/f/fbwi71b0g.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vw9tvi75k"/><path class="fbwi71b0g"/></g>`,
		"fallback": "kubai-duotone:tag",
	});
}

export default Component;
