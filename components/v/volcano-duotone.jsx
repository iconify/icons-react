import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wdkjl8_-p.css';
import '../../css/l/l4z80lbsv.css';
import '../../css/v/vaqt0isdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wdkjl8_-p"/><path class="l4z80lbsv"/><path class="vaqt0isdy"/></g>`,
		"fallback": "lucide-extended:volcano-duotone",
	});
}

export default Component;
