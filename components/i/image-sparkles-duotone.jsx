import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e-432ob4k.css';
import '../../css/s/s1gwt6bfx.css';
import '../../css/w/wh544ugln.css';
import '../../css/h/hdetc7bph.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="e-432ob4k"/><path class="s1gwt6bfx"/><path class="wh544ugln"/><path class="hdetc7bph"/></g>`,
		"fallback": "lucide-extended:image-sparkles-duotone",
	});
}

export default Component;
