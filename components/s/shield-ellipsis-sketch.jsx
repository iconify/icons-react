import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/c/c9fxj5l-c.css';
import '../../css/x/x5eb8q7zb.css';
import '../../css/p/ppc7f-b1t.css';
import '../../css/i/i90orrbwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="c9fxj5l-c"/><path class="wm-k x5eb8q7zb"/><path class="ppc7f-b1t wm-k"/><path class="i90orrbwv wm-a"/></g>`,
		"fallback": "withicons:shield-ellipsis-sketch",
	});
}

export default Component;
