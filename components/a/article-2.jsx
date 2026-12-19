import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r5pe9_bwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r5pe9_bwc"/>`,
		"fallback": "qingicon:article-2",
	});
}

export default Component;
