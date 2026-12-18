import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rj106cbwy.css';
import '../../css/a/a-itx2g8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="rj106cbwy"/><path class="a-itx2g8j"/><line x1="12" x2="12" y1="13.75" y2="20.25"/></g>`,
		"fallback": "nodo:person-reading",
	});
}

export default Component;
