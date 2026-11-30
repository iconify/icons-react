import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nqk_9uwdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nqk_9uwdv"/>`,
		"fallback": "kineticons:django-logo",
	});
}

export default Component;
