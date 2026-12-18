import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqnig2bvi.css';
import '../../css/o/o8dsscayr.css';
import '../../css/t/taq70jtyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tqnig2bvi"/><rect class="o8dsscayr"/><path class="taq70jtyp"/></g>`,
		"fallback": "nodo:neck-brace",
	});
}

export default Component;
