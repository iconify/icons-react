import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ldk811m7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ldk811m7t"/>`,
		"fallback": "qingicon:block-storage",
	});
}

export default Component;
