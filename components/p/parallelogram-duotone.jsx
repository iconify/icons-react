import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/umbz9ac8t.css';
import '../../css/j/j66orpyvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="umbz9ac8t"/><path class="j66orpyvd"/></g>`,
		"fallback": "lucide-extended:parallelogram-duotone",
	});
}

export default Component;
