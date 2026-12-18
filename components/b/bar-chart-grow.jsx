import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g3d6scb3j.css';
import '../../css/d/dixybqbpj.css';
import '../../css/p/pf6bw-f1k.css';
import '../../css/w/w0mi-ebqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="g3d6scb3j"/><path class="dixybqbpj"/><path class="pf6bw-f1k"/><path class="w0mi-ebqr"/></g>`,
		"fallback": "biskit:bar-chart-grow",
	});
}

export default Component;
