import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1b8qab0p.css';
import '../../css/h/havun4bca.css';
import '../../css/m/merju6bic.css';
import '../../css/l/l2eya5brj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="y1b8qab0p"/><circle class="havun4bca"/><circle class="merju6bic"/><line x1="10.5" x2="17.5" y1="15.75" y2="15.75"/><path class="l2eya5brj"/></g>`,
		"fallback": "nodo:cable-reel",
	});
}

export default Component;
