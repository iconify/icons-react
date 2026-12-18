import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/isd0c3b3c.css';
import '../../css/b/b5z_ai9mi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="isd0c3b3c"/><path class="b5z_ai9mi"/>`,
		"fallback": "pikaicons:briefcase-job-contrast",
	});
}

export default Component;
