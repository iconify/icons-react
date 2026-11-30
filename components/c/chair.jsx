import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xopbn5bwl.css';
import '../../css/b/bksjbzz-m.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xopbn5bwl"/><path class="bksjbzz-m"/></g>`,
		"fallback": "kubai-duotone:chair",
	});
}

export default Component;
