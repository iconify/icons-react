import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d45sm7b1j.css';
import '../../css/l/l_--vf41z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d45sm7b1j"/><path class="l_--vf41z"/></g>`,
		"fallback": "lucide-extended:eighth-note-duotone",
	});
}

export default Component;
