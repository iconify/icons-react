import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ehbr6sb7r.css';
import '../../css/d/dnaajc_oh.css';
import '../../css/c/c48ahdn6d.css';
import '../../css/m/mux2koqym.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ehbr6sb7r"/><path class="dnaajc_oh"/><path class="c48ahdn6d"/><path class="mux2koqym"/></g>`,
		"fallback": "kubai-line:backpack",
	});
}

export default Component;
