import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q9jk5qb_n.css';
import '../../css/w/wmdv98cop.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="q9jk5qb_n"/><path class="wmdv98cop"/></g>`,
		"fallback": "lucide-extended:user-question-mark-duotone",
	});
}

export default Component;
