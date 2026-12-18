import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y5vfg4b0l.css';
import '../../css/n/nru0hz1lu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y5vfg4b0l"/><path class="nru0hz1lu"/></g>`,
		"fallback": "nodo:issue-closed",
	});
}

export default Component;
