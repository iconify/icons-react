import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jwmajxb9o.css';
import '../../css/f/fyho2mbio.css';
import '../../css/a/aflaz_b9j.css';
import '../../css/g/gdc074b0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jwmajxb9o"/><path class="fyho2mbio"/><path class="aflaz_b9j"/><path class="gdc074b0b"/></g>`,
		"fallback": "lucide-extended:camcorder-duotone",
	});
}

export default Component;
