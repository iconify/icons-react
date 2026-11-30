import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/at5fl9yxc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="at5fl9yxc"/>`,
		"fallback": "kineticons:celery-logo",
	});
}

export default Component;
