import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ejf5xccwn.css';
import '../../css/q/qn-1hhb0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="ejf5xccwn"/><path class="qn-1hhb0u"/>`,
		"fallback": "pikaicons:briefcase-job-solid",
	});
}

export default Component;
