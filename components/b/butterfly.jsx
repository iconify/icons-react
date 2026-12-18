import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gh9gn_bil.css';
import '../../css/f/f7hpmk9pn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gh9gn_bil"/><line x1="12" x2="12" y1="8.5" y2="17.5"/><path class="f7hpmk9pn"/></g>`,
		"fallback": "nodo:butterfly",
	});
}

export default Component;
