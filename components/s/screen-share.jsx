import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y7z0cwbcm.css';
import '../../css/n/n5w_dnuex.css';
import '../../css/w/w9mwvcc6o.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="y7z0cwbcm"/><path class="n5w_dnuex"/><path class="w9mwvcc6o"/></g>`,
		"fallback": "kubai-duotone:screen-share",
	});
}

export default Component;
