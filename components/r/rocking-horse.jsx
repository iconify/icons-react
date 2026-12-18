import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bfpqbeifj.css';
import '../../css/x/x8e4zz6id.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bfpqbeifj"/><circle class="x8e4zz6id"/></g>`,
		"fallback": "nodo:rocking-horse",
	});
}

export default Component;
