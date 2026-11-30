import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b5eollbft.css';
import '../../css/w/wmuwv8bgf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b5eollbft"/><path class="wmuwv8bgf"/></g>`,
		"fallback": "kubai-line:a-arrow-down",
	});
}

export default Component;
