import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/re0ayr6yj.css';
import '../../css/k/k8my1uyzk.css';
import '../../css/j/j0a7pdblt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="re0ayr6yj"/><path class="k8my1uyzk"/><path class="j0a7pdblt"/></g>`,
		"fallback": "nodo:directions",
	});
}

export default Component;
