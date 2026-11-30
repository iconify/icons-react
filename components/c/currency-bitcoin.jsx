import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f4ytn974u.css';
import '../../css/e/e858kw1-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f4ytn974u"/><path class="e858kw1-b"/></g>`,
		"fallback": "kubai-line:currency-bitcoin",
	});
}

export default Component;
