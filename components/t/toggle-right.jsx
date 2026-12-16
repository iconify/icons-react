import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/x1jwvzjfc.css';
import '../../css/t/t4ktc_b3k.css';
import '../../css/p/purb1f5fr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-k x1jwvzjfc"/><path class="t4ktc_b3k"/><path class="purb1f5fr wm-s"/></g>`,
		"fallback": "withicons-bauhaus:toggle-right",
	});
}

export default Component;
