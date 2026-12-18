import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kz4x5pbec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kz4x5pbec"/>`,
		"fallback": "pikaicons:git-branch",
	});
}

export default Component;
