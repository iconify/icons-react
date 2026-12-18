import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ygmnmoa4h.css';
import '../../css/y/yd599nb-t.css';
import '../../css/o/ord2vj3bo.css';
import '../../css/v/v9qh-sb-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ygmnmoa4h"/><path class="yd599nb-t"/><path class="ord2vj3bo"/><path class="v9qh-sb-c"/></g>`,
		"fallback": "kubai-line:haze",
	});
}

export default Component;
