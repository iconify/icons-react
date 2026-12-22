import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mj1-udy-a.css';
import '../../css/s/snfz1pbne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mj1-udy-a"/><path class="snfz1pbne"/></g>`,
		"fallback": "lucide-extended:circles-small-duotone",
	});
}

export default Component;
