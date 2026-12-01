import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rastwlxme.css';
import '../../css/f/fwkbx9wnx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="rastwlxme secondary"/><path class="fwkbx9wnx primary"/></g>`,
		"fallback": "iconaut:semi-trailer-duotone",
	});
}

export default Component;
