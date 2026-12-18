import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/al8mucqsy.css';
import '../../css/a/aee-oz2at.css';
import '../../css/j/j9dbowghp.css';
import '../../css/p/p825deb8z.css';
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
		"content": `<g class="hntgybcog"><rect class="al8mucqsy"/><path class="aee-oz2at"/><line x1="6.5" x2="10" y1="6.5" y2="6.5"/><circle class="j9dbowghp"/><line x1="6.5" x2="10" y1="17.5" y2="17.5"/><path class="p825deb8z"/><path class="f7z5x_bhc"/><path class="nxobwlaew"/></g>`,
		"fallback": "nodo:server-sync",
	});
}

export default Component;
