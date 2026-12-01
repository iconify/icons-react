import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ej-tizilo.css';
import '../../css/u/u07rm6b4o.css';
import '../../css/d/d79oyzb2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ej-tizilo"/><path class="u07rm6b4o"/><circle class="d79oyzb2x"/></g>`,
		"fallback": "lucide:person-walking-cane",
	});
}

export default Component;
