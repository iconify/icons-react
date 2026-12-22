import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hx8b6tymd.css';
import '../../css/g/gws1ttb1k.css';
import '../../css/i/icj2mem8n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="hx8b6tymd"/><path class="gws1ttb1k"/><path class="icj2mem8n"/></g>`,
		"fallback": "lucide-extended:sixteenth-notes-duotone",
	});
}

export default Component;
