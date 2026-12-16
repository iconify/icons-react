import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pt3g7kddl.css';
import '../../css/q/q--ezrwxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pt3g7kddl"/><path class="q--ezrwxt wm-a"/></g>`,
		"fallback": "withicons:shoe",
	});
}

export default Component;
