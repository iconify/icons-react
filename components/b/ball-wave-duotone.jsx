import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w9hlx7bwi.css';
import '../../css/s/s56ivfbsu.css';
import '../../css/s/skdcvdbuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w9hlx7bwi"/><path class="s56ivfbsu"/><path class="skdcvdbuu"/><path class="w9hlx7bwi"/></g>`,
		"fallback": "kineticons:ball-wave-duotone",
	});
}

export default Component;
