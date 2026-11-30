import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/noorngb2n.css';
import '../../css/d/dq31nxbko.css';
import '../../css/i/ie1i99bwi.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/j/jvo6nabch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="noorngb2n"/><path class="dq31nxbko"/><path class="ie1i99bwi"/><path class="boz1ay-3b"/><path class="jvo6nabch"/><path class="dq31nxbko"/></g>`,
		"fallback": "kineticons:file-badge-duotone",
	});
}

export default Component;
