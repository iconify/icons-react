import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/z6y19e7xv.css';
import '../../css/r/rosaw-hdg.css';
import '../../css/l/lrqq_i0lz.css';
import '../../css/i/ipr6hnbpt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="z6y19e7xv"/><path class="rosaw-hdg wm-a"/><path class="lrqq_i0lz wm-k"/><path class="ipr6hnbpt wm-a"/></g>`,
		"fallback": "withicons:hand-metal-sketch",
	});
}

export default Component;
