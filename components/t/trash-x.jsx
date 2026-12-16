import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/icn8hubjb.css';
import '../../css/z/zt211jlvm.css';
import '../../css/p/p_4xi9bpt.css';
import '../../css/c/c6fb-jbnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="icn8hubjb wm-k"/><path class="zt211jlvm"/><path class="p_4xi9bpt"/><path class="c6fb-jbnd wm-s"/></g>`,
		"fallback": "withicons-bauhaus:trash-x",
	});
}

export default Component;
