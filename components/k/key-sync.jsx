import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-arzkiwy.css';
import '../../css/f/f7z5x_bhc.css';
import '../../css/n/nxobwlaew.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l-arzkiwy"/><path class="f7z5x_bhc"/><path class="nxobwlaew"/></g>`,
		"fallback": "nodo:key-sync",
	});
}

export default Component;
