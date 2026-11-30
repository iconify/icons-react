import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bq23ccb7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bq23ccb7f"/>`,
		"fallback": "kineticons:pocketbase-logo",
	});
}

export default Component;
