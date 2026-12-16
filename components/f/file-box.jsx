import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g9z4r1qvk.css';
import '../../css/c/co2ohitsa.css';
import '../../css/f/fs5xncbhf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="g9z4r1qvk"/><path class="co2ohitsa"/><path class="fs5xncbhf"/></g>`,
		"fallback": "withicons-bauhaus:file-box",
	});
}

export default Component;
