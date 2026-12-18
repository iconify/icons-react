import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/idcrfkb7q.css';
import '../../css/c/c2vbkibzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="idcrfkb7q"/><path class="c2vbkibzv"/></g>`,
		"fallback": "nodo:thesaurus",
	});
}

export default Component;
