import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gq32h_buu.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/i/iw52ge1hx.css';
import '../../css/x/xo2t0-a6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gq32h_buu"/><path class="yisdr-bxs"/><path class="iw52ge1hx"/><path class="xo2t0-a6w"/></g>`,
		"fallback": "kubai-line:database-minus",
	});
}

export default Component;
