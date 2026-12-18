import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/df0tbtqfy.css';
import '../../css/p/p-1j4ow-y.css';
import '../../css/x/xrn7t2brw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="df0tbtqfy"/><circle class="p-1j4ow-y"/><path class="xrn7t2brw"/></g>`,
		"fallback": "nodo:music-recognition",
	});
}

export default Component;
