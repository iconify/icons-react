import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hf_npacsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hf_npacsr wm-k"/>`,
		"fallback": "withicons:shrimp-solid",
	});
}

export default Component;
