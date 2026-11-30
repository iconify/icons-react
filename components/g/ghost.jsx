import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nae709-8j.css';
import '../../css/e/eanu-sbzk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="nae709-8j"/><path class="eanu-sbzk"/></g>`,
		"fallback": "kubai-line:ghost",
	});
}

export default Component;
