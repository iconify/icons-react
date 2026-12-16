import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fmrrr3bur.css';
import '../../css/u/u1b8c2b0t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fmrrr3bur"/><path class="u1b8c2b0t"/></g>`,
		"fallback": "tabler:circuit-galvanometer",
	});
}

export default Component;
