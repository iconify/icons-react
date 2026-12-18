import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/ls7ujjblf.css';
import '../../css/p/pyl_1eb6c.css';
import '../../css/f/fj4nag4ch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ls7ujjblf"/><path class="pyl_1eb6c"/><path class="fj4nag4ch"/></g>`,
		"fallback": "kubai-line:locker",
	});
}

export default Component;
