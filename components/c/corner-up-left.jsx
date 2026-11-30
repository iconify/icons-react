import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/loq5gglka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="loq5gglka"/>`,
		"fallback": "kubai-line:corner-up-left",
	});
}

export default Component;
