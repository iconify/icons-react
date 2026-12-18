import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xj2dawb0g.css';
import '../../css/r/r4n3y-bnx.css';
import '../../css/j/j6tnw9bdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xj2dawb0g"/><line x1="18" x2="19.25" y1="12.5" y2="6"/><circle class="r4n3y-bnx"/><path class="j6tnw9bdc"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:router-off",
	});
}

export default Component;
