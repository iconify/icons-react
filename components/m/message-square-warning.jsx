import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ixtbh3r1c.css';
import '../../css/f/feuhst0rt.css';
import '../../css/m/mq__8_tnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ixtbh3r1c"/><path class="feuhst0rt"/><path class="mq__8_tnt"/></g>`,
		"fallback": "kubai-line:message-square-warning",
	});
}

export default Component;
