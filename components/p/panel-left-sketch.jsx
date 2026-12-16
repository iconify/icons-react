import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k_-aedc4h.css';
import '../../css/f/fq170ub6j.css';
import '../../css/b/b8ayovb8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="k_-aedc4h"/><path class="fq170ub6j wm-k"/><path class="b8ayovb8q wm-a"/></g>`,
		"fallback": "withicons:panel-left-sketch",
	});
}

export default Component;
