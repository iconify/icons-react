import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wnw8ekblq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wnw8ekblq"/>`,
		"fallback": "iconaut:image-alert-solid",
	});
}

export default Component;
