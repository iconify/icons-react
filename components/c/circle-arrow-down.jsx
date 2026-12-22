import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/ebj_btb5f.css';
import '../../css/i/ihxu_josj.css';
import '../../css/d/didw5lb5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ebj_btb5f"/><path class="ihxu_josj"/><path class="didw5lb5n"/></g>`,
		"fallback": "matita:circle-arrow-down",
	});
}

export default Component;
