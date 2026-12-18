import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/t/tinnjkbqf.css';
import '../../css/p/p33kl6bob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="tinnjkbqf"/><path class="p33kl6bob"/></g>`,
		"fallback": "biskit:cast",
	});
}

export default Component;
