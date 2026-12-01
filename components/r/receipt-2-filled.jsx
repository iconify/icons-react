import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s1zy869kd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s1zy869kd"/>`,
		"fallback": "tabler:receipt-2-filled",
	});
}

export default Component;
