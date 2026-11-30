import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j6i799qid.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/s/sblnj_rko.css';
import '../../css/v/v1uugz1ug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j6i799qid"/><path class="yisdr-bxs"/><path class="sblnj_rko"/><path class="v1uugz1ug"/></g>`,
		"fallback": "kubai-line:database-x",
	});
}

export default Component;
