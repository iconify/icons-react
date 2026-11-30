import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tndo7u4re.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tndo7u4re"/>`,
		"fallback": "kineticons:qiskit-logo",
	});
}

export default Component;
