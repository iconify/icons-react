import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/yih7_bqrf.css';
import '../../css/e/e2dwpwb5f.css';
import '../../css/n/nfcq-9bxl.css';
import '../../css/b/bymrjbwvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="yih7_bqrf"/><path class="e2dwpwb5f wm-shadow"/><path class="nfcq-9bxl"/><path class="bymrjbwvt"/></g>`,
		"fallback": "withicons:castle-engrave",
	});
}

export default Component;
