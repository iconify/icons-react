import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o8jb8fbye.css';
import '../../css/i/iiqe6rb0r.css';
import '../../css/l/losky_bho.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o8jb8fbye"/><path class="iiqe6rb0r"/><path class="losky_bho"/>`,
		"fallback": "pikaicons:eye-on-contrast",
	});
}

export default Component;
