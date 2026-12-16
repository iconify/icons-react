import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/d-pkb8bke.css';
import '../../css/i/i_1s_388g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="d-pkb8bke"/><path class="i_1s_388g"/></g>`,
		"fallback": "tabler:circuit-source-ac",
	});
}

export default Component;
