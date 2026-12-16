import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/d/d4wkgj4uz.css';
import '../../css/n/n8e1iibpa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="d4wkgj4uz wm-k"/><path class="n8e1iibpa wm-s"/></g>`,
		"fallback": "withicons:folder-cog-gloss",
	});
}

export default Component;
