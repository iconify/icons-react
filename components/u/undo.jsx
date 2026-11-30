import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ej5kvvakg.css';
import '../../css/g/gnr4oc8hq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ej5kvvakg"/><path class="gnr4oc8hq"/></g>`,
		"fallback": "kubai-line:undo",
	});
}

export default Component;
