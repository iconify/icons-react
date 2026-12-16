import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k4-5wf0ar.css';
import '../../css/e/egw225boj.css';
import '../../css/f/fc3j9nayz.css';
import '../../css/z/z2v1xkb_y.css';
import '../../css/x/xl856hbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="k4-5wf0ar"/><path class="egw225boj wm-k"/><path class="fc3j9nayz wm-a"/><path class="wm-k z2v1xkb_y"/><path class="wm-a xl856hbpi"/></g>`,
		"fallback": "withicons:folder-input-sketch",
	});
}

export default Component;
