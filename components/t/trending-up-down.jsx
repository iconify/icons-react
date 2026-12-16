import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rfmg5byfu.css';
import '../../css/w/wq7v63kou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rfmg5byfu wm-k"/><path class="wm-a wq7v63kou"/>`,
		"fallback": "withicons-bauhaus:trending-up-down",
	});
}

export default Component;
