import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yykx9_b9u.css';
import '../../css/b/bpnpvac6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yykx9_b9u"/><line x1="9" x2="15" y1="3.5" y2="3.5"/><line x1="5.83" x2="18.17" y1="15.5" y2="15.5"/><circle class="bpnpvac6w"/></g>`,
		"fallback": "nodo:round-bottom-flask",
	});
}

export default Component;
