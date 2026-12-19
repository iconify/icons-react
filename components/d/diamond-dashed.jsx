import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vt2gn9bde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vt2gn9bde"/>`,
		"fallback": "qingicon:diamond-dashed",
	});
}

export default Component;
