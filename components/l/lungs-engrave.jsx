import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jf7--db-z.css';
import '../../css/a/afn5ef3my.css';
import '../../css/p/phomx3h5b.css';
import '../../css/q/q9cu3vu_g.css';
import '../../css/p/pxeuh29up.css';
import '../../css/o/or28_2bkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jf7--db-z wm-k"/><path class="afn5ef3my wm-a"/><path class="phomx3h5b wm-shadow"/><path class="q9cu3vu_g wm-k"/><path class="pxeuh29up wm-k"/><path class="or28_2bkn wm-a"/></g>`,
		"fallback": "withicons:lungs-engrave",
	});
}

export default Component;
