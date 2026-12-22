import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yobz3k_8s.css';
import '../../css/l/lbq_m-8jk.css';
import '../../css/a/a2qpj5b-s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yobz3k_8s"/><path class="lbq_m-8jk"/><path class="a2qpj5b-s"/></g>`,
		"fallback": "lucide-extended:chess-queen-duotone",
	});
}

export default Component;
