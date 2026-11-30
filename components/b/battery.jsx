import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i87gybwve.css';
import '../../css/d/dpe-obbvl.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="i87gybwve"/><path class="dpe-obbvl"/></g>`,
		"fallback": "kubai-duotone:battery",
	});
}

export default Component;
