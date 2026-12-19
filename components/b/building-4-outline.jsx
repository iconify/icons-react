import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d5g-6f4gk.css';
import '../../css/n/nsu71qmwt.css';
import '../../css/g/ges14hbyl.css';
import '../../css/r/rbhupmbfl.css';
import '../../css/s/ssw9nzxti.css';
import '../../css/a/a0biq5bfq.css';
import '../../css/u/u6o8hfbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d5g-6f4gk"/><path class="nsu71qmwt"/><path class="ges14hbyl"/><path class="rbhupmbfl"/><path class="ssw9nzxti"/><path class="a0biq5bfq"/><path class="u6o8hfbis"/></g>`,
		"fallback": "fmicon:building-4-outline",
	});
}

export default Component;
