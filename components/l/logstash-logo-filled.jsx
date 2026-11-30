import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ze5_9791m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ze5_9791m"/>`,
		"fallback": "kineticons:logstash-logo-filled",
	});
}

export default Component;
