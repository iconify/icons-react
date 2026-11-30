import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/px6sjdbli.css';
import '../../css/d/d7fh15btu.css';
import '../../css/z/zlunheyok.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="px6sjdbli"/><path class="d7fh15btu"/><path class="zlunheyok"/></g>`,
		"fallback": "kubai-line:light-switch",
	});
}

export default Component;
