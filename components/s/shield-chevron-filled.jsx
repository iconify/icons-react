import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qzxu9zbpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qzxu9zbpm"/>`,
		"fallback": "tabler:shield-chevron-filled",
	});
}

export default Component;
