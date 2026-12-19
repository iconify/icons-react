import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h09oduywn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h09oduywn"/>`,
		"fallback": "qingicon:brain-2",
	});
}

export default Component;
