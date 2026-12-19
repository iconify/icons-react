import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/urzy8k_qo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="urzy8k_qo"/>`,
		"fallback": "qingicon:arrow-fat-up-line",
	});
}

export default Component;
