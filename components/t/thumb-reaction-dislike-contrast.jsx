import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx6pz-ejl.css';
import '../../css/s/sr19grb9y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jx6pz-ejl"/><path class="sr19grb9y"/>`,
		"fallback": "pikaicons:thumb-reaction-dislike-contrast",
	});
}

export default Component;
