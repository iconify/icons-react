import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kbo51o26x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kbo51o26x"/>`,
		"fallback": "kubai-line:corner-left-up",
	});
}

export default Component;
