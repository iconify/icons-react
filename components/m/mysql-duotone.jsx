import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v8ukmsbtu.css';
import '../../css/i/id--74bfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary v8ukmsbtu"/><path class="id--74bfo primary"/></g>`,
		"fallback": "iconaut:mysql-duotone",
	});
}

export default Component;
