import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c6mptxb0r.css';
import '../../css/u/u3qdz8b-a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="c6mptxb0r"/><path class="u3qdz8b-a"/></g>`,
		"fallback": "lucide-extended:mountain-duotone",
	});
}

export default Component;
