import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xo-r_87oc.css';
import '../../css/h/hmg9b9qkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="4.5" x2="4.5" y1="3" y2="21"/><path class="xo-r_87oc"/><circle class="hmg9b9qkg"/></g>`,
		"fallback": "nodo:feature-flag",
	});
}

export default Component;
