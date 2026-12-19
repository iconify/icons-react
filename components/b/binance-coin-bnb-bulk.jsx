import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/snhqai-_x.css';
import '../../css/c/c1czlibto.css';
import '../../css/i/ib8nd0q5h.css';
import '../../css/f/fcbhr02yb.css';
import '../../css/k/kyt2-6bro.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="snhqai-_x"/><path class="c1czlibto"/><path class="ib8nd0q5h"/><path class="fcbhr02yb"/><path class="kyt2-6bro"/></g>`,
		"fallback": "fmicon:binance-coin-bnb-bulk",
	});
}

export default Component;
