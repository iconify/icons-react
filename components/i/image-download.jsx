import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/p/prvj5fb8d.css';
import '../../css/s/s1zc9ibxu.css';
import '../../css/w/w169wwp-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uru0ifjob"/><path class="prvj5fb8d"/><circle class="s1zc9ibxu"/><path class="w169wwp-q"/></g>`,
		"fallback": "nodo:image-download",
	});
}

export default Component;
