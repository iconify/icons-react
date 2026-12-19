import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ix5l3qa3s.css';
import '../../css/x/xt9dvtb_a.css';
import '../../css/m/mqyi26bkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ix5l3qa3s"/><path class="xt9dvtb_a"/><path class="mqyi26bkx"/></g>`,
		"fallback": "fmicon:wind-2-outline",
	});
}

export default Component;
