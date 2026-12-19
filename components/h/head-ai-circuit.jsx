import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hz2szvgua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hz2szvgua"/>`,
		"fallback": "qingicon:head-ai-circuit",
	});
}

export default Component;
