import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/ge0cj4bkm.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lgqnzz1pa.css';
import '../../css/h/hnomd9d6o.css';
import '../../css/p/pczvanbqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ge0cj4bkm secondary"/><g class="dt0cm9dhy primary"><path class="lgqnzz1pa"/><path class="hnomd9d6o"/><path class="pczvanbqh"/></g>`,
		"fallback": "iconaut:voice-isolation-duo",
	});
}

export default Component;
