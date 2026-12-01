import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/umw-7e67x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="umw-7e67x"/>`,
		"fallback": "tabler:chart-treemap-filled",
	});
}

export default Component;
