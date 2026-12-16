import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mpvy98rgt.css';
import '../../css/d/dkfxxxbxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="mpvy98rgt wm-k"/><path class="dkfxxxbxk wm-a"/></g>`,
		"fallback": "withicons-bauhaus:ice-cream-bowl",
	});
}

export default Component;
