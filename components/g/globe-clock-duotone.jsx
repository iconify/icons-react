import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s4loe0bnw.css';
import '../../css/c/cgji0xbxf.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s4loe0bnw"/><path class="cgji0xbxf"/></g>`,
		"fallback": "pullo:globe-clock-duotone",
	});
}

export default Component;
