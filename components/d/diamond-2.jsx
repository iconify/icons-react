import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/i/ij9ym4dkr.css';
import '../../css/z/zv62064xv.css';
import '../../css/u/u52158hby.css';
import '../../css/n/nuzhdsabb.css';
import '../../css/u/uz5sr1e6p.css';
import '../../css/r/ryfhk5bfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ij9ym4dkr"/><path class="zv62064xv"/><path class="u52158hby"/><path class="nuzhdsabb"/><path class="uz5sr1e6p"/><path class="ryfhk5bfb"/></g>`,
		"fallback": "biskit:diamond-2",
	});
}

export default Component;
