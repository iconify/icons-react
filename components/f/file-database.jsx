import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w33elebrk.css';
import '../../css/v/vdq5zd3ap.css';
import '../../css/g/geupurf9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w33elebrk"/><path class="vdq5zd3ap"/><path class="geupurf9n"/></g>`,
		"fallback": "vadivam:file-database",
	});
}

export default Component;
