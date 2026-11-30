import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/ziyktkb4z.css';
import '../../css/x/xutdo-nbh.css';
import '../../css/z/zu24swh1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ziyktkb4z"/><path class="xutdo-nbh"/><path class="zu24swh1w"/></g>`,
		"fallback": "kubai-line:squares-intersect",
	});
}

export default Component;
