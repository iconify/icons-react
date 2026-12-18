import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bn36fpbcl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bn36fpbcl"/><line x1="9" x2="11" y1="11.5" y2="11.5"/><line x1="9" x2="11" y1="15" y2="15"/><line x1="13" x2="15" y1="18" y2="18"/></g>`,
		"fallback": "nodo:rain-gauge",
	});
}

export default Component;
