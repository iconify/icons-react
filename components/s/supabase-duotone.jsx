import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/ni-ubdyac.css';
import '../../css/f/fj9-_zblu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ni-ubdyac secondary"/><path class="fj9-_zblu primary"/></g>`,
		"fallback": "iconaut:supabase-duotone",
	});
}

export default Component;
