import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rbj0fnbxl.css';
import '../../css/c/co9gw2bmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rbj0fnbxl"/><path class="co9gw2bmo"/></g>`,
		"fallback": "nodo:panda",
	});
}

export default Component;
