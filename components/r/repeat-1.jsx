import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p2oi95ydu.css';
import '../../css/t/t3eeo4b5n.css';
import '../../css/y/y6zwgitia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p2oi95ydu"/><path class="t3eeo4b5n"/><path class="y6zwgitia"/></g>`,
		"fallback": "kubai-line:repeat-1",
	});
}

export default Component;
