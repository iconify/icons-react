import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nuflw8ttt.css';
import '../../css/w/wxy7qktvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nuflw8ttt"/><path class="wxy7qktvt"/></g>`,
		"fallback": "lucide-extended:rectangle-vertical-duotone",
	});
}

export default Component;
