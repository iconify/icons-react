import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c2qsarbzm.css';
import '../../css/o/ordhgqbcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c2qsarbzm"/><path class="ordhgqbcp"/></g>`,
		"fallback": "kubai-line:headlights",
	});
}

export default Component;
