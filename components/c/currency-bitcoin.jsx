import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/km5zlpppx.css';
import '../../css/b/b2pwcsgvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="km5zlpppx"/><path class="b2pwcsgvp"/></g>`,
		"fallback": "kubai-line:currency-bitcoin",
	});
}

export default Component;
