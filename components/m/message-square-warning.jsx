import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/v0okju_4l.css';
import '../../css/e/eusd1gb0v.css';
import '../../css/u/u5kqlpbib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="v0okju_4l"/><path class="eusd1gb0v"/><path class="u5kqlpbib"/></g>`,
		"fallback": "matita:message-square-warning",
	});
}

export default Component;
