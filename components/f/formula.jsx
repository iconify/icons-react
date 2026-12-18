import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xwt9k9bds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xwt9k9bds"/><line x1="6" x2="11.5" y1="10" y2="10"/><line x1="14" x2="20" y1="11" y2="19"/><line x1="20" x2="14" y1="11" y2="19"/></g>`,
		"fallback": "nodo:formula",
	});
}

export default Component;
