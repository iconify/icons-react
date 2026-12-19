import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kzt_h2jsx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kzt_h2jsx"/>`,
		"fallback": "qingicon:folder-key",
	});
}

export default Component;
