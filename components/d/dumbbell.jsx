import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kmavv2c6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kmavv2c6g"/>`,
		"fallback": "tabler:dumbbell",
	});
}

export default Component;
