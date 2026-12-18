import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sain7bl6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sain7bl6n"/>`,
		"fallback": "kubai-line:parallelogram",
	});
}

export default Component;
