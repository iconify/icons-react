import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v2zrlt31d.css';
import '../../css/p/pycwafbxz.css';
import '../../css/v/vchjptkob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v2zrlt31d"/><circle class="pycwafbxz"/><path class="vchjptkob"/></g>`,
		"fallback": "nodo:multi-tool",
	});
}

export default Component;
