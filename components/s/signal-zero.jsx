import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/p/pgv5of25n.css';
import '../../css/h/h68ikib2q.css';
import '../../css/a/afii9acul.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="pgv5of25n wm-shadow"/><path class="h68ikib2q wm-shadow"/><path class="afii9acul"/></g>`,
		"fallback": "withicons-brutal:signal-zero",
	});
}

export default Component;
