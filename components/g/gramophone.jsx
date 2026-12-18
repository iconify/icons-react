import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iqqikkbkm.css';
import '../../css/d/djtr6bbsd.css';
import '../../css/v/vt_v87b0w.css';
import '../../css/u/udl7pkb9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iqqikkbkm"/><path class="djtr6bbsd"/><rect class="vt_v87b0w"/><path class="udl7pkb9w"/></g>`,
		"fallback": "nodo:gramophone",
	});
}

export default Component;
