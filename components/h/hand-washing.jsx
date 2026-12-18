import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_0dggtux.css';
import '../../css/q/q0gm07par.css';
import '../../css/r/r2_9aez8w.css';
import '../../css/g/gxqst-b0x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i_0dggtux"/><circle class="q0gm07par"/><path class="r2_9aez8w"/><path class="gxqst-b0x"/></g>`,
		"fallback": "nodo:hand-washing",
	});
}

export default Component;
