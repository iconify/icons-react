import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b5wzdz6iv.css';
import '../../css/v/vqlhyqbxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="b5wzdz6iv"/><path class="vqlhyqbxt"/></g>`,
		"fallback": "kubai-line:check-check",
	});
}

export default Component;
