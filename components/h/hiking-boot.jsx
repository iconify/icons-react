import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nru9ibb7p.css';
import '../../css/s/sctdzfslr.css';
import '../../css/k/kvlrt9bfy.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nru9ibb7p"/><path class="sctdzfslr"/><path class="kvlrt9bfy"/></g>`,
		"fallback": "kubai-duotone:hiking-boot",
	});
}

export default Component;
