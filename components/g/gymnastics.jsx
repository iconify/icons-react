import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dqolircih.css';
import '../../css/b/b5pans9fd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dqolircih"/><path class="b5pans9fd"/><line x1="5.5" x2="18.5" y1="20.75" y2="20.75"/></g>`,
		"fallback": "nodo:gymnastics",
	});
}

export default Component;
