import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rpdfiyboo.css';
import '../../css/r/rglu3gpid.css';
import '../../css/m/m3oaynjvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rpdfiyboo wm-k"/><path class="rglu3gpid wm-k"/><path class="m3oaynjvc wm-k"/>`,
		"fallback": "withicons-bauhaus:avatar-dino",
	});
}

export default Component;
