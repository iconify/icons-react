import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x6m358v_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x6m358v_q"/>`,
		"fallback": "qingicon:circle-chevron-down",
	});
}

export default Component;
