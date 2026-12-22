import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pmhy-8ban.css';
import '../../css/u/uskdve4om.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pmhy-8ban"/><path class="uskdve4om"/></g>`,
		"fallback": "lucide-extended:mouse-pointer-2-duotone",
	});
}

export default Component;
