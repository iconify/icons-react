import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/biz4j8b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="biz4j8b8x"/>`,
		"fallback": "iconaut:netflix-solid",
	});
}

export default Component;
