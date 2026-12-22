import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jpxp63ipw.css';
import '../../css/t/ta3y2rbgi.css';
import '../../css/j/j7ouok5_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jpxp63ipw"/><path class="ta3y2rbgi"/><path class="j7ouok5_s"/></g>`,
		"fallback": "matita:door",
	});
}

export default Component;
