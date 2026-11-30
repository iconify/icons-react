import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jwwuu7xfg.css';
import '../../css/e/ekn9e6bvf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jwwuu7xfg"/><path class="ekn9e6bvf"/></g>`,
		"fallback": "kubai-line:arrow-big-down-dash",
	});
}

export default Component;
