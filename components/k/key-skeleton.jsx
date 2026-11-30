import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p451n444v.css';
import '../../css/e/eedsmxrzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p451n444v"/><path class="eedsmxrzw"/></g>`,
		"fallback": "kubai-line:key-skeleton",
	});
}

export default Component;
