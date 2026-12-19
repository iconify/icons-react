import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gzqvrybhm.css';
import '../../css/l/lelj-ldtd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gzqvrybhm secondary"/><path class="lelj-ldtd primary"/></g>`,
		"fallback": "iconaut:mic-alert-duotone",
	});
}

export default Component;
