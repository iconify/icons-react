import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kv0el6bzr.css';
import '../../css/y/yf9j0hb2h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kv0el6bzr"/><path class="yf9j0hb2h"/></g>`,
		"fallback": "kubai-line:directions",
	});
}

export default Component;
