import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/f3zdtwbop.css';
import '../../css/u/urn8b-bcc.css';
import '../../css/m/m5qizqblo.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="f3zdtwbop"/><path class="urn8b-bcc"/><path class="m5qizqblo"/><path class="yl6o83_mn"/></g>`,
		"fallback": "biskit:emoji-satisfied-square",
	});
}

export default Component;
