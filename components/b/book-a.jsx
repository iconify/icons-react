import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/m/mrr5dnb9x.css';
import '../../css/y/ykz5-7k0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ot8yzyb7e"/><path class="mrr5dnb9x"/><path class="ykz5-7k0x"/></g>`,
		"fallback": "kineticons:book-a",
	});
}

export default Component;
