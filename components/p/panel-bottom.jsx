import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qvtkozb0e.css';
import '../../css/t/tpqmagb3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qvtkozb0e"/><path class="tpqmagb3h"/></g>`,
		"fallback": "matita:panel-bottom",
	});
}

export default Component;
