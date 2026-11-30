import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tw4bw8x2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tw4bw8x2b"/>`,
		"fallback": "kineticons:gurobi-logo",
	});
}

export default Component;
