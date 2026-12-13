import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cqnw6pb8i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cqnw6pb8i"/>`,
		"fallback": "cbi:sonoff-logo",
	});
}

export default Component;
