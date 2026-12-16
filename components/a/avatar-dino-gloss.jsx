import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hps4ybcda.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hps4ybcda wm-k"/>`,
		"fallback": "withicons:avatar-dino-gloss",
	});
}

export default Component;
