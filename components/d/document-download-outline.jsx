import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_iswu7sf.css';
import '../../css/d/di01z-bab.css';
import '../../css/g/g56bh1bhs.css';
import '../../css/j/jf55bgb_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h_iswu7sf"/><path class="di01z-bab"/><path class="g56bh1bhs"/><path class="jf55bgb_a"/></g>`,
		"fallback": "fmicon:document-download-outline",
	});
}

export default Component;
