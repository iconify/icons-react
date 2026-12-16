import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/q/qbpz77bub.css';
import '../../css/y/y1w7v1b4a.css';
import '../../css/o/oo7j11e9i.css';
import '../../css/p/pd0u0txrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="qbpz77bub"/><path class="wm-shine y1w7v1b4a"/><path class="oo7j11e9i wm-k"/><path class="pd0u0txrd wm-a"/></g>`,
		"fallback": "withicons-kawaii:puja-thali",
	});
}

export default Component;
