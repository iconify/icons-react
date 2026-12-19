import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qj91_f80q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qj91_f80q"/>`,
		"fallback": "qingicon:gold",
	});
}

export default Component;
