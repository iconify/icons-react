import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvwzedcdp.css';
import '../../css/z/z0w-e8bcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvwzedcdp"/><path class="z0w-e8bcs"/></g>`,
		"fallback": "kubai-line:case-lower",
	});
}

export default Component;
