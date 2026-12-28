import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lylojebqt.css';
import '../../css/a/amj8xzb4z.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lylojebqt"/><path class="amj8xzb4z"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:crop-ai",
	});
}

export default Component;
