import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/igz2irbwa.css';
import '../../css/h/h-akeyl1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="igz2irbwa secondary"/><path class="h-akeyl1t primary"/></g>`,
		"fallback": "iconaut:text-width-duotone",
	});
}

export default Component;
