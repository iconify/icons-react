import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/iwfa4pbfb.css';
import '../../css/m/ma0ql88mi.css';
import '../../css/a/ahm466dqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="iwfa4pbfb wm-a"/><path class="ma0ql88mi wm-k"/><path class="ahm466dqi wm-a"/></g>`,
		"fallback": "withicons:cow-sketch",
	});
}

export default Component;
