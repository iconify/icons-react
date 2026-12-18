import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hf2k7jfms.css';
import '../../css/o/o3qnuccfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hf2k7jfms"/><path class="o3qnuccfq"/></g>`,
		"fallback": "kubai-line:video-call",
	});
}

export default Component;
