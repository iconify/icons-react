import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dcy1brb5p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dcy1brb5p"/>`,
		"fallback": "biskit:check",
	});
}

export default Component;
