import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etuzekb3t.css';
import '../../css/u/uhmcihi5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="etuzekb3t"/><path class="uhmcihi5l"/></g>`,
		"fallback": "kubai-line:lightbulb",
	});
}

export default Component;
