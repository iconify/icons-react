import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v46_avb3u.css';
import '../../css/w/wj82msbsm.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v46_avb3u"/><path class="wj82msbsm"/></g>`,
		"fallback": "kubai-duotone:nut-bolt",
	});
}

export default Component;
