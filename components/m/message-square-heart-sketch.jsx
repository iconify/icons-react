import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qavwiobmf.css';
import '../../css/x/x0q1qj6ny.css';
import '../../css/e/ertd7by_j.css';
import '../../css/n/npqxnldat.css';
import '../../css/r/rv0yn2boy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qavwiobmf"/><path class="wm-k x0q1qj6ny"/><path class="ertd7by_j wm-a"/><path class="npqxnldat wm-k"/><path class="rv0yn2boy wm-a"/></g>`,
		"fallback": "withicons:message-square-heart-sketch",
	});
}

export default Component;
