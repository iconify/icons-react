import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ze5-yccwy.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ze5-yccwy"/>`,
		"fallback": "pinhead:angry-face-in-circle",
	});
}

export default Component;
