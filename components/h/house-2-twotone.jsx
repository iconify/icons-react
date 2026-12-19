import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/l/lpxe8mokt.css';
import '../../css/i/i7ny1hb1n.css';
import '../../css/s/solngqbbq.css';
import '../../css/t/tviftwbbu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><path class="f-gkwqbhf"/><path class="lpxe8mokt"/><path class="i7ny1hb1n"/><path class="solngqbbq"/><path class="tviftwbbu"/></g>`,
		"fallback": "fmicon:house-2-twotone",
	});
}

export default Component;
