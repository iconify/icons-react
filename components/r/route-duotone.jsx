import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yki4r46rz.css';
import '../../css/b/bnofw4bug.css';
import '../../css/x/x2vyd-b1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yki4r46rz"/><path class="bnofw4bug"/><path class="x2vyd-b1v"/></g>`,
		"fallback": "lucide-extended:route-duotone",
	});
}

export default Component;
