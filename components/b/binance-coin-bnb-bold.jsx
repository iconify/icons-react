import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dnjcgwbdy.css';
import '../../css/c/c1czlibto.css';
import '../../css/l/lspbiibja.css';
import '../../css/m/mwi_fgr0s.css';
import '../../css/f/fsari1bel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dnjcgwbdy"/><path class="c1czlibto"/><path class="lspbiibja"/><path class="mwi_fgr0s"/><path class="fsari1bel"/></g>`,
		"fallback": "fmicon:binance-coin-bnb-bold",
	});
}

export default Component;
