import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ic-ho0nff.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ic-ho0nff"/>`,
		"fallback": "tabler:chart-bar-descending",
	});
}

export default Component;
