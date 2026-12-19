import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkzv_j0bg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dkzv_j0bg"/>`,
		"fallback": "qingicon:brackets-curly-more",
	});
}

export default Component;
