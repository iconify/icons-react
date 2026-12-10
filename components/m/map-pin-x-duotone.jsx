import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dsclmdb4v.css';
import '../../css/z/z_4uhobqi.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dsclmdb4v"/><path class="z_4uhobqi"/></g>`,
		"fallback": "pullo:map-pin-x-duotone",
	});
}

export default Component;
