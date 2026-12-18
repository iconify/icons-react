import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t-7lz5bmz.css';
import '../../css/n/ngroj5bzb.css';
import '../../css/y/yphewc7qd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t-7lz5bmz"/><circle class="ngroj5bzb"/><line x1="13.5" x2="20.5" y1="6.5" y2="6.5"/><circle class="yphewc7qd"/><line x1="13.5" x2="18.5" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:radio-button",
	});
}

export default Component;
