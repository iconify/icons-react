import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/l/lpxe8mokt.css';
import '../../css/o/oo4p2y5ab.css';
import '../../css/s/solngqbbq.css';
import '../../css/p/p508gtwvn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><path class="f-gkwqbhf"/><path class="lpxe8mokt"/><path class="oo4p2y5ab"/><path class="solngqbbq"/><path class="p508gtwvn"/></g>`,
		"fallback": "fmicon:house-2",
	});
}

export default Component;
