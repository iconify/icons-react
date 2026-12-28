import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zjknabbiu.css';
import '../../css/o/oql3oi4yg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zjknabbiu"/><path class="oql3oi4yg"/></g>`,
		"fallback": "kubai-line:pencil",
	});
}

export default Component;
