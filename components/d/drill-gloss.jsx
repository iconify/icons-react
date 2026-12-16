import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/j/jk23vtbip.css';
import '../../css/o/ohaabfb9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="jk23vtbip wm-k"/><path class="ohaabfb9e wm-a"/></g>`,
		"fallback": "withicons:drill-gloss",
	});
}

export default Component;
