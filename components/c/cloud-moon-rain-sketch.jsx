import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/skpzfqbih.css';
import '../../css/t/t6uhaqbmc.css';
import '../../css/j/j6t-0nbxp.css';
import '../../css/l/lh31or1ip.css';
import '../../css/p/pmbdxxevy.css';
import '../../css/s/see62jb1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="skpzfqbih"/><path class="t6uhaqbmc wm-a"/><path class="j6t-0nbxp wm-s"/><path class="lh31or1ip wm-k"/><path class="pmbdxxevy wm-a"/><path class="see62jb1s wm-s"/></g>`,
		"fallback": "withicons:cloud-moon-rain-sketch",
	});
}

export default Component;
