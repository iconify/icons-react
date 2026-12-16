import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/soakkhhiz.css';
import '../../css/p/ph23azb1p.css';
import '../../css/s/sgk94fr4r.css';
import '../../css/u/u8zwk5bze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="soakkhhiz"/><path class="ph23azb1p wm-k"/><path class="sgk94fr4r wm-k"/><path class="u8zwk5bze wm-a"/></g>`,
		"fallback": "withicons:align-top-sketch",
	});
}

export default Component;
