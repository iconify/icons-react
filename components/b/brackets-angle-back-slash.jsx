import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qbybipthi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qbybipthi"/>`,
		"fallback": "qingicon:brackets-angle-back-slash",
	});
}

export default Component;
