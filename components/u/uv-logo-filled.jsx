import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzwf-rbcy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzwf-rbcy"/>`,
		"fallback": "kineticons:uv-logo-filled",
	});
}

export default Component;
