import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ytupfq7ua.css';
import '../../css/g/g_wq6bb5e.css';
import '../../css/q/q823lcb8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ytupfq7ua"/><path class="g_wq6bb5e"/><path class="q823lcb8j"/></g>`,
		"fallback": "kubai-line:text-search",
	});
}

export default Component;
