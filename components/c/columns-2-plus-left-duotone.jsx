import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vgbdm8bcw.css';
import '../../css/f/f1nruybzz.css';
import '../../css/e/e74kasb9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="vgbdm8bcw"/><path class="f1nruybzz"/><path class="e74kasb9b"/></g>`,
		"fallback": "lucide-extended:columns-2-plus-left-duotone",
	});
}

export default Component;
