import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q3ke34bey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q3ke34bey"/>`,
		"fallback": "tabler:hotel-service-filled",
	});
}

export default Component;
