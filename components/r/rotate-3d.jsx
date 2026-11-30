import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o-pyw2b4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o-pyw2b4j"/>`,
		"fallback": "kubai-line:rotate-3d",
	});
}

export default Component;
