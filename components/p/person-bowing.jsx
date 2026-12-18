import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fbnpwsodw.css';
import '../../css/f/fztrr-tfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="fbnpwsodw"/><path class="fztrr-tfe"/></g>`,
		"fallback": "nodo:person-bowing",
	});
}

export default Component;
