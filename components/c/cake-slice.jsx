import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mw2w7fejx.css';
import '../../css/n/n9h5_9byn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mw2w7fejx"/><path class="n9h5_9byn"/></g>`,
		"fallback": "kubai-line:cake-slice",
	});
}

export default Component;
