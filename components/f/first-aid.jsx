import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sic3b4b-q.css';
import '../../css/q/qdknh9alr.css';
import '../../css/w/w26bkoo3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sic3b4b-q"/><path class="qdknh9alr"/><path class="w26bkoo3b"/></g>`,
		"fallback": "kubai-line:first-aid",
	});
}

export default Component;
