import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a-8z2g_9x.css';
import '../../css/z/zwgra7b6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a-8z2g_9x"/><path class="zwgra7b6j"/></g>`,
		"fallback": "kubai-line:sleep",
	});
}

export default Component;
