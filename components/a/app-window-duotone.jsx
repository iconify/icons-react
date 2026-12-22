import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/naire2b2z.css';
import '../../css/y/y5__e6bnu.css';
import '../../css/t/tazgthb2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="naire2b2z"/><path class="y5__e6bnu"/><path class="tazgthb2z"/></g>`,
		"fallback": "lucide-extended:app-window-duotone",
	});
}

export default Component;
