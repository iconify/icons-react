import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/q/q-mhogb-d.css';
import '../../css/o/o2rp0fb0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="q-mhogb-d"/><path transform="matrix(.5 0 0 .5 6 6)" class="o2rp0fb0b"/></g>`,
		"fallback": "kubai-line:play-circle",
	});
}

export default Component;
