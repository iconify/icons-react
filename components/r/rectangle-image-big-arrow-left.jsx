import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jrs8i6w-y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jrs8i6w-y"/>`,
		"fallback": "qingicon:rectangle-image-big-arrow-left",
	});
}

export default Component;
