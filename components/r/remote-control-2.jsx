import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/h/hktyv9b2e.css';
import '../../css/y/ylehi3hhy.css';
import '../../css/c/cseotjq_n.css';
import '../../css/c/ceqttbbii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="hktyv9b2e"/><path class="ylehi3hhy"/><path class="cseotjq_n"/><path class="ceqttbbii"/></g>`,
		"fallback": "biskit:remote-control-2",
	});
}

export default Component;
