import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k84g8vwks.css';
import '../../css/h/h3cs5legb.css';
import '../../css/v/vpb8zqbmc.css';
import '../../css/q/qb2xu4b4x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="k84g8vwks"/><path class="h3cs5legb wm-k"/><path class="vpb8zqbmc wm-k"/><path class="qb2xu4b4x wm-a"/></g>`,
		"fallback": "withicons:tram-front-sketch",
	});
}

export default Component;
