import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zmlqvobyi.css';
import '../../css/g/gd6yy3b6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zmlqvobyi"/><path class="gd6yy3b6t"/></g>`,
		"fallback": "kubai-line:arrow-up-from-dot",
	});
}

export default Component;
