import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tk8pfmb-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tk8pfmb-m"/>`,
		"fallback": "qingicon:rectangle-plus-minus",
	});
}

export default Component;
