import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d277vk1kz.css';
import '../../css/y/y7i0kwb0e.css';
import '../../css/x/xez4mb_rj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d277vk1kz"/><path class="y7i0kwb0e"/><path class="xez4mb_rj"/></g>`,
		"fallback": "lucide-extended:bowl-chopsticks-duotone",
	});
}

export default Component;
