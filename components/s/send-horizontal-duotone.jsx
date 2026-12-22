import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/shvjtpbvv.css';
import '../../css/p/pyr94hb0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="shvjtpbvv"/><path class="pyr94hb0b"/></g>`,
		"fallback": "lucide-extended:send-horizontal-duotone",
	});
}

export default Component;
