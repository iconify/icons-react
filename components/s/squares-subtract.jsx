import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i98a2lbao.css';
import '../../css/x/xx5y-mbae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i98a2lbao"/><path class="xx5y-mbae"/></g>`,
		"fallback": "kubai-line:squares-subtract",
	});
}

export default Component;
