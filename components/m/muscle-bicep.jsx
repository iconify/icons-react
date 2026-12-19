import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xuh5ste6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xuh5ste6w"/>`,
		"fallback": "tabler:muscle-bicep",
	});
}

export default Component;
