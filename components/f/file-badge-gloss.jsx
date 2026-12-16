import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/e/eob0pabfk.css';
import '../../css/w/wa2s52bml.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="eob0pabfk wm-k"/><path class="wa2s52bml wm-a"/></g>`,
		"fallback": "withicons:file-badge-gloss",
	});
}

export default Component;
