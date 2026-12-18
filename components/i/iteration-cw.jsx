import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zoth6diro.css';
import '../../css/a/adkyefb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zoth6diro"/><path class="adkyefb5j"/></g>`,
		"fallback": "kubai-line:iteration-cw",
	});
}

export default Component;
