import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w9jzcvbvd.css';
import '../../css/q/q_3vvubnh.css';
import '../../css/k/kuvk-j0en.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="w9jzcvbvd"/><path class="q_3vvubnh"/><path class="kuvk-j0en"/></g>`,
		"fallback": "kubai-duotone:music-player",
	});
}

export default Component;
