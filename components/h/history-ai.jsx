import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xea7aqb5w.css';
import '../../css/c/cra2tgsek.css';
import '../../css/z/z1e2aug7s.css';
import '../../css/u/u_90jfbfe.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xea7aqb5w"/><path class="cra2tgsek"/><path class="z1e2aug7s"/><path class="u_90jfbfe"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:history-ai",
	});
}

export default Component;
