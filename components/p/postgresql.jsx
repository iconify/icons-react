import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vcy4yzbxr.css';
import '../../css/v/v5wwi-bdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vcy4yzbxr"/><path class="v5wwi-bdo"/></g>`,
		"fallback": "iconaut:postgresql",
	});
}

export default Component;
