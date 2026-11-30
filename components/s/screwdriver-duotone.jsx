import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v3cjseb0e.css';
import '../../css/j/jo1afdpyg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="v3cjseb0e"/><path class="jo1afdpyg"/></g>`,
		"fallback": "lucide-extended:screwdriver-duotone",
	});
}

export default Component;
