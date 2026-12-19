import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jlk_tab6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jlk_tab6n"/>`,
		"fallback": "qingicon:circle-image-big-ai",
	});
}

export default Component;
