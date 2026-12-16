import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/sm1edb8ji.css';
import '../../css/i/ip134d8an.css';
import '../../css/o/ohtj0i3jo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="sm1edb8ji wm-k"/><path class="ip134d8an"/><path class="ohtj0i3jo wm-s"/></g>`,
		"fallback": "withicons-bauhaus:megaphone-off",
	});
}

export default Component;
