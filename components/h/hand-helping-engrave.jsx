import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/di9nb-_8c.css';
import '../../css/t/toio1zudv.css';
import '../../css/h/h4882bkuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="di9nb-_8c"/><path class="toio1zudv wm-shadow"/><path class="h4882bkuh"/></g>`,
		"fallback": "withicons:hand-helping-engrave",
	});
}

export default Component;
