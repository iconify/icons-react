import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/njq5bn7mp.css';
import '../../css/w/wwtltpb5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="njq5bn7mp secondary"/><path class="primary wwtltpb5x"/></g>`,
		"fallback": "iconaut:kali-linux-duotone",
	});
}

export default Component;
