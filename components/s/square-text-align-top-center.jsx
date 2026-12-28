import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lu1th4bpj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lu1th4bpj"/>`,
		"fallback": "vadivam:square-text-align-top-center",
	});
}

export default Component;
