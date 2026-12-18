import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/spbf49b5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="spbf49b5l"/>`,
		"fallback": "kubai-line:rotate-3d",
	});
}

export default Component;
