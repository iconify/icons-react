import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o2um4w71y.css';
import '../../css/c/cskobvbzu.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o2um4w71y"/><path class="cskobvbzu"/></g>`,
		"fallback": "pullo:globe-pin-duotone",
	});
}

export default Component;
