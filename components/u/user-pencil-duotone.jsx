import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/eph0mrbza.css';
import '../../css/w/wzzw3ccej.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="eph0mrbza"/><path class="wzzw3ccej"/></g>`,
		"fallback": "pullo:user-pencil-duotone",
	});
}

export default Component;
