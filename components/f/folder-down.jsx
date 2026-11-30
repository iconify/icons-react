import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fokaiccrt.css';
import '../../css/x/xnsvfbbzp.css';
import '../../css/f/f9dpzdwrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fokaiccrt"/><path class="xnsvfbbzp"/><path class="f9dpzdwrg"/></g>`,
		"fallback": "kubai-line:folder-down",
	});
}

export default Component;
