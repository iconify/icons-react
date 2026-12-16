import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/y2s0me40k.css';
import '../../css/k/k-gh7tb-k.css';
import '../../css/l/l-mwyf6_n.css';
import '../../css/m/mrpsvib8v.css';
import '../../css/e/e4v6jpbkb.css';
import '../../css/f/f37recb-y.css';
import '../../css/p/pe_sdnbss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k y2s0me40k"/><path class="k-gh7tb-k wm-a"/><path class="l-mwyf6_n wm-shadow"/><path class="mrpsvib8v wm-k"/><path class="e4v6jpbkb wm-k"/><path class="f37recb-y wm-a"/><path class="pe_sdnbss wm-a"/></g>`,
		"fallback": "withicons:rotate-3d-engrave",
	});
}

export default Component;
