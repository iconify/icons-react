import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/p/p9x28zbxj.css';
import '../../css/a/a1l70cc7c.css';
import '../../css/r/rajdm55ll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="p9x28zbxj"/><path class="a1l70cc7c"/><path class="rajdm55ll"/></g>`,
		"fallback": "kineticons:route-arrow-right-duotone",
	});
}

export default Component;
