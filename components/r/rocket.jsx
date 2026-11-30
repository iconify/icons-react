import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/u6f4bn6ig.css';
import '../../css/p/pzajrrt6q.css';
import '../../css/v/vyljmlbtp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="u6f4bn6ig"/><path class="pzajrrt6q"/><path class="vyljmlbtp"/></g>`,
		"fallback": "kubai-line:rocket",
	});
}

export default Component;
