import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gr9ax4dzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gr9ax4dzc"/>`,
		"fallback": "tabler:photo-square-rounded-filled",
	});
}

export default Component;
