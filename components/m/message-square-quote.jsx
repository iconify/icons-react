import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/ixtbh3r1c.css';
import '../../css/c/ckm7hvbvi.css';
import '../../css/m/my2979wot.css';
import '../../css/i/i2riezc3c.css';
import '../../css/h/husff9zcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ixtbh3r1c"/><path class="ckm7hvbvi"/><path class="my2979wot"/><path class="i2riezc3c"/><path class="husff9zcc"/></g>`,
		"fallback": "kubai-line:message-square-quote",
	});
}

export default Component;
