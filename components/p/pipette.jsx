import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jz49erazr.css';
import '../../css/s/sy30c3bgo.css';
import '../../css/v/vrpc9rb5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jz49erazr"/><path class="sy30c3bgo"/><path class="vrpc9rb5q"/></g>`,
		"fallback": "kubai-line:pipette",
	});
}

export default Component;
