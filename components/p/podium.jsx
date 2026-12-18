import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qdc7zlb7l.css';
import '../../css/e/eg5gnpbxq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qdc7zlb7l"/><line x1="9" x2="9" y1="14.5" y2="20.5"/><line x1="15" x2="15" y1="16.5" y2="20.5"/><path class="eg5gnpbxq"/></g>`,
		"fallback": "nodo:podium",
	});
}

export default Component;
