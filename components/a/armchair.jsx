import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gmltf_btd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gmltf_btd"/><line x1="6" x2="6" y1="20" y2="21.25"/><line x1="18" x2="18" y1="20" y2="21.25"/></g>`,
		"fallback": "nodo:armchair",
	});
}

export default Component;
