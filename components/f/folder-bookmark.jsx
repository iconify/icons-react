import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rqy35zbsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rqy35zbsz"/>`,
		"fallback": "qingicon:folder-bookmark",
	});
}

export default Component;
