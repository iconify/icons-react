import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvpgyud4e.css';
import '../../css/r/riuy8619f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jvpgyud4e"/><path class="riuy8619f"/><line x1="10.5" x2="10.5" y1="5" y2="14"/></g>`,
		"fallback": "nodo:airship",
	});
}

export default Component;
