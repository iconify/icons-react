import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dhpbir5ih.css';
import '../../css/j/ji5-fnfqt.css';
import '../../css/h/htgq620ov.css';
import '../../css/w/w0hvrxb0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="dhpbir5ih"/><path class="ji5-fnfqt"/><path class="htgq620ov"/><path class="w0hvrxb0r"/></g>`,
		"fallback": "kubai-line:logs",
	});
}

export default Component;
