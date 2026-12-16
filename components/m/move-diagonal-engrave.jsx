import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/ivy-8g9at.css';
import '../../css/p/p57z8gpvv.css';
import '../../css/j/jf3ff5b6w.css';
import '../../css/g/gi_p70b2p.css';
import '../../css/y/ylilxtb4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ivy-8g9at wm-k"/><path class="p57z8gpvv wm-a"/><path class="jf3ff5b6w wm-shadow"/><path class="gi_p70b2p wm-k"/><path class="wm-a ylilxtb4t"/></g>`,
		"fallback": "withicons:move-diagonal-engrave",
	});
}

export default Component;
