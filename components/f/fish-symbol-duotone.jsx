import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hm65ef7rd.css';
import '../../css/i/io4dh5b3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hm65ef7rd"/><path class="io4dh5b3o"/></g>`,
		"fallback": "kineticons:fish-symbol-duotone",
	});
}

export default Component;
