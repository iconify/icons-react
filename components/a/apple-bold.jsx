import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/k/k_9nsm_4w.css';
import '../../css/i/i-w3z0b6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="k_9nsm_4w"/><path class="i-w3z0b6t"/></g>`,
		"fallback": "fmicon:apple-bold",
	});
}

export default Component;
