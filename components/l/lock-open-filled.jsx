import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/i4jakw2uu.css';
import '../../css/t/t-h7q1a6t.css';
import '../../css/l/lefkcbb2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="i4jakw2uu"/><path class="t-h7q1a6t"/><path class="lefkcbb2w"/></g>`,
		"fallback": "kineticons:lock-open-filled",
	});
}

export default Component;
