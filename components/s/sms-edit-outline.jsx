import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qul6vqf9j.css';
import '../../css/h/ht_6e3b4c.css';
import '../../css/s/s2a819ijq.css';
import '../../css/h/hhqf4-b-i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qul6vqf9j"/><path class="ht_6e3b4c"/><path class="s2a819ijq"/><path class="hhqf4-b-i"/></g>`,
		"fallback": "fmicon:sms-edit-outline",
	});
}

export default Component;
