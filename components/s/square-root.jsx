import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qvvay70oa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qvvay70oa"/>`,
		"fallback": "kubai-line:square-root",
	});
}

export default Component;
