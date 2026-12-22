import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nas79acqg.css';
import '../../css/p/p6j85-bwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nas79acqg"/><path class="p6j85-bwr"/></g>`,
		"fallback": "kubai-line:settings-hexagon",
	});
}

export default Component;
