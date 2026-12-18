import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7etk_afd.css';
import '../../css/n/n9jy-rbgi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l7etk_afd"/><path class="n9jy-rbgi"/></g>`,
		"fallback": "nodo:camera-settings",
	});
}

export default Component;
