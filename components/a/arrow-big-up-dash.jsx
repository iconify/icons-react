import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l38i8ustm.css';
import '../../css/e/ezoz4kb0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l38i8ustm"/><path class="ezoz4kb0t"/></g>`,
		"fallback": "kubai-line:arrow-big-up-dash",
	});
}

export default Component;
