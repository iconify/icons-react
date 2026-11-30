import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bxta66v4n.css';
import '../../css/g/g9onon9di.css';
import '../../css/i/iodxe5btf.css';
import '../../css/w/whl4dtb6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bxta66v4n"/><path class="g9onon9di"/><path class="iodxe5btf"/><path class="whl4dtb6n"/></g>`,
		"fallback": "kubai-line:basket",
	});
}

export default Component;
