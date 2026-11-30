import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kb8j_6gvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kb8j_6gvz"/>`,
		"fallback": "kineticons:git-logo",
	});
}

export default Component;
