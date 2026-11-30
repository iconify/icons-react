import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i_z7ejbts.css';
import '../../css/j/jfdgrfbqy.css';
import '../../css/o/ox8nnkitm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i_z7ejbts"/><path class="jfdgrfbqy"/><path class="ox8nnkitm"/></g>`,
		"fallback": "kubai-line:concierge-bell",
	});
}

export default Component;
