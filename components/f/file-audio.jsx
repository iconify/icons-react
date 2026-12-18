import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ls7ujjblf.css';
import '../../css/y/y48v1sb4p.css';
import '../../css/m/m2ruw_g4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ls7ujjblf"/><path class="y48v1sb4p"/><path class="m2ruw_g4d"/></g>`,
		"fallback": "kubai-line:file-audio",
	});
}

export default Component;
