import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t2u13acoq.css';
import '../../css/n/n139bzbsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t2u13acoq"/><path class="n139bzbsl"/></g>`,
		"fallback": "kubai-line:table-of-contents",
	});
}

export default Component;
