import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/npozdfbke.css';
import '../../css/t/tapx_tx9p.css';
import '../../css/y/y6zwgitia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="npozdfbke"/><path class="tapx_tx9p"/><path class="y6zwgitia"/></g>`,
		"fallback": "kubai-line:repeat-1",
	});
}

export default Component;
