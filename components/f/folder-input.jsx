import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/umpaxcfzc.css';
import '../../css/t/t6qtf5boa.css';
import '../../css/g/gh0q5mb3i.css';
import '../../css/b/bbk10obyg.css';
import '../../css/i/ic-dwxb0t.css';
import '../../css/i/ixhrlbcyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="umpaxcfzc wm-shadow"/><path class="t6qtf5boa"/><path class="gh0q5mb3i"/><path class="bbk10obyg"/><path class="ic-dwxb0t"/><path class="ixhrlbcyl"/></g>`,
		"fallback": "withicons-retro:folder-input",
	});
}

export default Component;
