import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sktjskohi.css';
import '../../css/b/bxc1lsbvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sktjskohi"/><path class="bxc1lsbvd"/></g>`,
		"fallback": "kubai-line:superscript",
	});
}

export default Component;
