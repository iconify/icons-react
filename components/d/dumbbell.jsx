import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ed7hbbc4n.css';
import '../../css/c/cpj66kb-d.css';
import '../../css/e/e4o_yub6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ed7hbbc4n"/><path class="cpj66kb-d"/><path class="e4o_yub6v"/></g>`,
		"fallback": "kubai-line:dumbbell",
	});
}

export default Component;
