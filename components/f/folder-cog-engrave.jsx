import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/j063l_bpx.css';
import '../../css/f/fft2s9byp.css';
import '../../css/w/w5htzst9d.css';
import '../../css/r/rq0acdbhu.css';
import '../../css/q/q8vdfbk1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="j063l_bpx wm-k"/><path class="fft2s9byp wm-s"/><path class="w5htzst9d wm-shadow"/><path class="rq0acdbhu wm-k"/><path class="q8vdfbk1f wm-s"/></g>`,
		"fallback": "withicons:folder-cog-engrave",
	});
}

export default Component;
