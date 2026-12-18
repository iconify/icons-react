import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fdhiz3tsy.css';
import '../../css/h/hk5r7k56i.css';
import '../../css/z/zpul-2bdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fdhiz3tsy"/><path class="hk5r7k56i"/><path class="zpul-2bdu"/></g>`,
		"fallback": "kubai-line:charger",
	});
}

export default Component;
