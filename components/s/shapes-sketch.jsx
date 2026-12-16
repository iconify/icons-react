import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/h6p607ikw.css';
import '../../css/z/zhjft9lnl.css';
import '../../css/p/pn2mdibhd.css';
import '../../css/e/eu810cmpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="h6p607ikw"/><path class="wm-k zhjft9lnl"/><path class="pn2mdibhd wm-k"/><path class="eu810cmpd wm-a"/></g>`,
		"fallback": "withicons:shapes-sketch",
	});
}

export default Component;
