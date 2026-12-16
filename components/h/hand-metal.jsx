import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/ttp9w1b0r.css';
import '../../css/f/fc5h4wbrq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ttp9w1b0r wm-k"/><path class="fc5h4wbrq wm-k"/>`,
		"fallback": "withicons-bauhaus:hand-metal",
	});
}

export default Component;
