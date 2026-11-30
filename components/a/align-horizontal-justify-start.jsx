import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s50368wof.css';
import '../../css/e/eu3vnkefm.css';
import '../../css/g/gc-svhbcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s50368wof"/><path class="eu3vnkefm"/><path class="gc-svhbcq"/></g>`,
		"fallback": "iconaut:align-horizontal-justify-start",
	});
}

export default Component;
