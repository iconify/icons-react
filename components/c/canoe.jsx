import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/job00ccqh.css';
import '../../css/x/xwsyw57-n.css';
import '../../css/d/dl3llzfet.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="job00ccqh"/><path class="xwsyw57-n"/><path class="dl3llzfet"/></g>`,
		"fallback": "kubai-line:canoe",
	});
}

export default Component;
