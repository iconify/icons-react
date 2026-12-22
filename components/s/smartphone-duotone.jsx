import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t_j-e8bln.css';
import '../../css/f/fsgh9ubnr.css';
import '../../css/w/wtvptr35v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="t_j-e8bln"/><path class="fsgh9ubnr"/><path class="wtvptr35v"/></g>`,
		"fallback": "lucide-extended:smartphone-duotone",
	});
}

export default Component;
