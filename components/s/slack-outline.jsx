import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sg1burx1x.css';
import '../../css/r/rifq1ma-c.css';
import '../../css/u/utpwko0gh.css';
import '../../css/c/clzae3bic.css';
import '../../css/n/nk08iibnp.css';
import '../../css/e/eex21-h5k.css';
import '../../css/g/g8pd6jfyg.css';
import '../../css/e/euk2suo1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sg1burx1x"/><path class="rifq1ma-c"/><path class="utpwko0gh"/><path class="clzae3bic"/><path class="nk08iibnp"/><path class="eex21-h5k"/><path class="g8pd6jfyg"/><path class="euk2suo1m"/></g>`,
		"fallback": "fmicon:slack-outline",
	});
}

export default Component;
