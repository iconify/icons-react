import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jwaq43bfq.css';
import '../../css/t/tqr8e126y.css';
import '../../css/g/gc9_v39kl.css';
import '../../css/o/ojtchyqmw.css';
import '../../css/i/idca56bgc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="jwaq43bfq"/><path class="tqr8e126y wm-shine"/><path class="gc9_v39kl wm-k"/><path class="ojtchyqmw wm-a"/><path class="idca56bgc wm-shine"/></g>`,
		"fallback": "withicons-kawaii:holly",
	});
}

export default Component;
