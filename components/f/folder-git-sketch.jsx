import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/inv_mmbwa.css';
import '../../css/a/akc8_ccth.css';
import '../../css/l/l9phfdblv.css';
import '../../css/r/rs6p9owkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="inv_mmbwa"/><path class="akc8_ccth wm-a"/><path class="l9phfdblv wm-k"/><path class="rs6p9owkq wm-a"/></g>`,
		"fallback": "withicons:folder-git-sketch",
	});
}

export default Component;
