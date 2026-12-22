import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fwzjz79jf.css';
import '../../css/w/wmoe6h_xo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fwzjz79jf"/><path class="wmoe6h_xo"/></g>`,
		"fallback": "lucide-extended:navigation-vertical-duotone",
	});
}

export default Component;
