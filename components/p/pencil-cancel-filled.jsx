import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ewqsv2ofu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ewqsv2ofu"/>`,
		"fallback": "tabler:pencil-cancel-filled",
	});
}

export default Component;
