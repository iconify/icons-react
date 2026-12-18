import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ou244bblc.css';
import '../../css/m/malqmdu6o.css';
import '../../css/r/r27u22byj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ou244bblc"/><circle class="malqmdu6o"/><path class="r27u22byj"/></g>`,
		"fallback": "nodo:wasp",
	});
}

export default Component;
