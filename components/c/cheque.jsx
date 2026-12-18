import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dd-tssbeh.css';
import '../../css/z/z76mbvbau.css';
import '../../css/q/qpshaqnsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dd-tssbeh"/><line x1="6" x2="12" y1="9.5" y2="9.5"/><rect class="z76mbvbau"/><path class="qpshaqnsz"/><line x1="13.5" x2="18" y1="15.25" y2="15.25"/></g>`,
		"fallback": "nodo:cheque",
	});
}

export default Component;
