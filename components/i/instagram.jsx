import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/m/mk883p-7t.css';
import '../../css/u/uagn2bcpf.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="mk883p-7t"/><path class="uagn2bcpf"/><path class="q7j0vmh9z"/></g>`,
		"fallback": "biskit:instagram",
	});
}

export default Component;
