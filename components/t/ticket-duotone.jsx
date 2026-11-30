import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nl_ai7b3v.css';
import '../../css/l/lzsvzz55t.css';
import '../../css/h/h-9aqjbwa.css';
import '../../css/w/w8d6txbey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nl_ai7b3v"/><path class="nl_ai7b3v"/><path class="lzsvzz55t"/><path class="h-9aqjbwa"/><path class="w8d6txbey"/></g>`,
		"fallback": "kineticons:ticket-duotone",
	});
}

export default Component;
