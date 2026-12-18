import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eq2-eabpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eq2-eabpj"/>`,
		"fallback": "kubai-line:space",
	});
}

export default Component;
