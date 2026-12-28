import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hmw_zv6di.css';
import '../../css/o/o4z88li8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hmw_zv6di"/><path class="o4z88li8j"/></g>`,
		"fallback": "kubai-line:reply",
	});
}

export default Component;
