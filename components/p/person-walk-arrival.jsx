import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z8auyyb0s.css';
import '../../css/n/ni5ot8cil.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z8auyyb0s"/><path class="ni5ot8cil"/></g>`,
		"fallback": "tabler:person-walk-arrival",
	});
}

export default Component;
