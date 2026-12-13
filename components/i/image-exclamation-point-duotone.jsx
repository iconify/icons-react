import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gxp8_jc5b.css';
import '../../css/h/hu78kul4p.css';
import '../../css/f/fe81k0bsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gxp8_jc5b"/><path class="hu78kul4p"/><path class="fe81k0bsy"/></g>`,
		"fallback": "lucide-extended:image-exclamation-point-duotone",
	});
}

export default Component;
