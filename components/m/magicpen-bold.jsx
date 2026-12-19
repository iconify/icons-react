import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/di1u6hbde.css';
import '../../css/d/dqkqxnb_a.css';
import '../../css/p/pmcvdl5se.css';
import '../../css/w/w6rgpnh7s.css';
import '../../css/l/lah-1bczj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="di1u6hbde"/><path class="dqkqxnb_a"/><path class="pmcvdl5se"/><path class="w6rgpnh7s"/><path class="lah-1bczj"/></g>`,
		"fallback": "fmicon:magicpen-bold",
	});
}

export default Component;
