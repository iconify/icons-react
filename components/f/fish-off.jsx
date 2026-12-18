import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ez2gzbb0n.css';
import '../../css/v/vi53v1bez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ez2gzbb0n"/><circle class="vi53v1bez"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:fish-off",
	});
}

export default Component;
