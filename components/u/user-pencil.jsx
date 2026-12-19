import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/akkq_fbjz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="akkq_fbjz"/>`,
		"fallback": "qingicon:user-pencil",
	});
}

export default Component;
