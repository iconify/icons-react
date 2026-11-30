import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rz5ecxbaj.css';
import '../../css/n/ndb6c0b1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rz5ecxbaj"/><path class="ndb6c0b1r"/></g>`,
		"fallback": "kubai-line:magnet",
	});
}

export default Component;
