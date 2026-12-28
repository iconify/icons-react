import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k0cia74zj.css';
import '../../css/z/zrn0y8b9v.css';
import '../../css/y/y1lu8ymjt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k0cia74zj"/><path class="zrn0y8b9v"/><path class="y1lu8ymjt"/></g>`,
		"fallback": "vadivam:printer-check",
	});
}

export default Component;
