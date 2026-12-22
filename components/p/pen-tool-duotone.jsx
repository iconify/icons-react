import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i0l65rb9b.css';
import '../../css/k/kgbjr2bfs.css';
import '../../css/w/was8753xj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="i0l65rb9b"/><path class="kgbjr2bfs"/><path class="was8753xj"/></g>`,
		"fallback": "lucide-extended:pen-tool-duotone",
	});
}

export default Component;
