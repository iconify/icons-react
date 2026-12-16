import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/f0eed0brz.css';
import '../../css/y/ylml5ka6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="f0eed0brz wm-k"/><path class="wm-a ylml5ka6h"/></g>`,
		"fallback": "withicons:snake-sketch",
	});
}

export default Component;
