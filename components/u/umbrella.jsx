import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7775kbcm.css';
import '../../css/s/smmy2nbhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c7775kbcm"/><path class="smmy2nbhr"/></g>`,
		"fallback": "nodo:umbrella",
	});
}

export default Component;
