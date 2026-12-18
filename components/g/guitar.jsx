import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xdogdbc0s.css';
import '../../css/b/bnm49obam.css';
import '../../css/x/xd7ydoxnv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xdogdbc0s"/><circle class="bnm49obam"/><path class="xd7ydoxnv"/></g>`,
		"fallback": "nodo:guitar",
	});
}

export default Component;
