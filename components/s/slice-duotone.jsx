import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/owcd5qlzh.css';
import '../../css/o/ovlibwy6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="owcd5qlzh"/><path class="ovlibwy6z"/></g>`,
		"fallback": "kineticons:slice-duotone",
	});
}

export default Component;
