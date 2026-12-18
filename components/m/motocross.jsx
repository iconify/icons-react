import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rt26gobkg.css';
import '../../css/u/uu41e_bhy.css';
import '../../css/m/mmt04wbxx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rt26gobkg"/><circle class="uu41e_bhy"/><path class="mmt04wbxx"/></g>`,
		"fallback": "nodo:motocross",
	});
}

export default Component;
