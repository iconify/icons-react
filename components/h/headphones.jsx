import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a7x2mkb7t.css';
import '../../css/n/ntvba5vqt.css';
import '../../css/p/p0cwi0hrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a7x2mkb7t"/><path class="ntvba5vqt"/><path class="p0cwi0hrn"/></g>`,
		"fallback": "kubai-line:headphones",
	});
}

export default Component;
