import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdzkw6kfy.css';
import '../../css/a/aclpudbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sdzkw6kfy"/><path class="aclpudbjj"/><line x1="9" x2="15" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:plaque",
	});
}

export default Component;
