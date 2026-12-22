import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/or7nb0blf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="or7nb0blf"/>`,
		"fallback": "kubai-line:circle-dashed",
	});
}

export default Component;
