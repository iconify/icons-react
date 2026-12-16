import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l7zx4zbpi.css';
import '../../css/b/bwbpdef7g.css';
import '../../css/k/kinup9bkr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="l7zx4zbpi wm-k"/><path class="bwbpdef7g wm-k"/><path class="kinup9bkr wm-a"/></g>`,
		"fallback": "withicons:cupid-bow-sketch",
	});
}

export default Component;
