import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dqcnvov8b.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dqcnvov8b"/>`,
		"fallback": "devicon-plain:gstreamer-wordmark",
	});
}

export default Component;
