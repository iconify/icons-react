import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ekagujbxt.css';
import '../../css/w/w38nocbjt.css';
import '../../css/t/tei0ykvlz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ekagujbxt"><path class="w38nocbjt"/><path class="tei0ykvlz"/></g>`,
		"fallback": "pikaicons:sun-duo-stroke",
	});
}

export default Component;
