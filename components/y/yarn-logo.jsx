import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/izlv-o2hw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="izlv-o2hw"/>`,
		"fallback": "kineticons:yarn-logo",
	});
}

export default Component;
