import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k8jf8_buc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k8jf8_buc"/>`,
		"fallback": "qingicon:steering-2",
	});
}

export default Component;
