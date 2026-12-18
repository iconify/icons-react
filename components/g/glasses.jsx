import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gqwst8bpl.css';
import '../../css/j/jeoakqunt.css';
import '../../css/b/bn2_a4bsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gqwst8bpl"/><path class="jeoakqunt"/><path class="bn2_a4bsy"/></g>`,
		"fallback": "kubai-line:glasses",
	});
}

export default Component;
