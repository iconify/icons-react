import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adqxhqbvn.css';
import '../../css/l/ly7scms6x.css';
import '../../css/n/n9-ydcc9n.css';
import '../../css/n/nlv-eoo5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="adqxhqbvn"/><path class="ly7scms6x"/><circle class="n9-ydcc9n"/><path class="nlv-eoo5z"/></g>`,
		"fallback": "nodo:music-library",
	});
}

export default Component;
