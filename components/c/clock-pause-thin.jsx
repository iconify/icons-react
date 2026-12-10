import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bz34hmanc.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bz34hmanc"/>`,
		"fallback": "pullo:clock-pause-thin",
	});
}

export default Component;
