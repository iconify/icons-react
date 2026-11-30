import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pqt1hcc4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pqt1hcc4k"/>`,
		"fallback": "kineticons:semaphore-ci-logo",
	});
}

export default Component;
