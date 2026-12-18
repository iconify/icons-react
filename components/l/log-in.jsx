import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s4iiljbll.css';
import '../../css/i/i1l25sbcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s4iiljbll"/><path class="i1l25sbcy"/></g>`,
		"fallback": "kubai-line:log-in",
	});
}

export default Component;
