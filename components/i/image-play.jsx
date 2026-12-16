import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/oc2ixkbdg.css';
import '../../css/s/sxh2y4cne.css';
import '../../css/d/dslivdd3t.css';
import '../../css/r/rhtxgnb0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="oc2ixkbdg wm-k"/><path class="sxh2y4cne wm-k"/><path class="dslivdd3t wm-s"/><path class="rhtxgnb0i"/></g>`,
		"fallback": "withicons-bauhaus:image-play",
	});
}

export default Component;
