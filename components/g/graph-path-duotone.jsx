import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fbnmmlkyn.css';
import '../../css/r/r6zeg816r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fbnmmlkyn"/><path class="r6zeg816r"/></g>`,
		"fallback": "lucide-extended:graph-path-duotone",
	});
}

export default Component;
