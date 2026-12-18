import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/imjre-bst.css';
import '../../css/g/ghq1_6krx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="imjre-bst"/><line x1="14" x2="14" y1="5" y2="2.75"/><line x1="7" x2="17" y1="8" y2="8"/><rect class="ghq1_6krx"/></g>`,
		"fallback": "nodo:flip-phone",
	});
}

export default Component;
