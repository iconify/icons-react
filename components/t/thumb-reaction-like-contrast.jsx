import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ofnyp3-_r.css';
import '../../css/i/ix-d_rbfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ofnyp3-_r"/><path class="ix-d_rbfj"/>`,
		"fallback": "pikaicons:thumb-reaction-like-contrast",
	});
}

export default Component;
