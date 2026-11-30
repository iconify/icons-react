import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p6f99ibcl.css';
import '../../css/y/yo90l2bgu.css';
import '../../css/n/n5nfi2v9e.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="p6f99ibcl"/><path transform="translate(-.664 -.664)scale(1.083)" class="yo90l2bgu"/><path transform="translate(-.664 -.664)scale(1.083)" class="n5nfi2v9e"/></g>`,
		"fallback": "kubai-duotone:coffee-machine",
	});
}

export default Component;
