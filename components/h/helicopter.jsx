import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r640nybub.css';
import '../../css/t/tb6api7ex.css';
import '../../css/j/j7mj4cbws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r640nybub"/><path class="tb6api7ex"/><path class="j7mj4cbws"/></g>`,
		"fallback": "kubai-line:helicopter",
	});
}

export default Component;
