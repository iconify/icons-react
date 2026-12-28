import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f3zwyrtdc.css';
import '../../css/p/pjq4yhnde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f3zwyrtdc"/><path class="pjq4yhnde"/></g>`,
		"fallback": "tabler:waves-3-left",
	});
}

export default Component;
