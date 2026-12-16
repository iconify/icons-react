import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/foa0r2era.css';
import '../../css/o/okhlhu4gt.css';
import '../../css/u/u0vowkb7c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="foa0r2era wm-k"/><path class="okhlhu4gt wm-s"/><path class="u0vowkb7c wm-s"/>`,
		"fallback": "withicons-bauhaus:roller-coaster",
	});
}

export default Component;
