import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lys2ibb8o.css';
import '../../css/c/c147i5g9x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lys2ibb8o"/><circle class="c147i5g9x"/></g>`,
		"fallback": "lucide:person-height",
	});
}

export default Component;
