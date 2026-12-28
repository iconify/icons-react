import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pf6dz3bot.css';
import '../../css/i/i94a5bu7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pf6dz3bot"/><path class="i94a5bu7c"/></g>`,
		"fallback": "vadivam:candy-off",
	});
}

export default Component;
