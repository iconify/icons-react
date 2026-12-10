import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dj2bktbuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dj2bktbuu"/>`,
		"fallback": "tabler:border-all-open-bottom",
	});
}

export default Component;
