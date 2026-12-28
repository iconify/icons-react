import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i9d2dkrxa.css';
import '../../css/a/ax683rx7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i9d2dkrxa"/><path class="ax683rx7t"/></g>`,
		"fallback": "vadivam:package-x",
	});
}

export default Component;
