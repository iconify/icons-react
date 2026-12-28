import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p0d_eovyc.css';
import '../../css/a/a1pwsuikq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="p0d_eovyc"/><path class="a1pwsuikq"/></g>`,
		"fallback": "vadivam:mountain-snow",
	});
}

export default Component;
