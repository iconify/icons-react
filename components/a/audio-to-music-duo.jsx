import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wc6ogfb3n.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nqf6xabka.css';
import '../../css/v/vuenz7vex.css';
import '../../css/m/mgcpn2m7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary wc6ogfb3n"/><g class="dt0cm9dhy primary"><path class="nqf6xabka"/><path class="vuenz7vex"/><path class="mgcpn2m7j"/></g>`,
		"fallback": "iconaut:audio-to-music-duo",
	});
}

export default Component;
