import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wim-3lb9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wim-3lb9t"/>`,
		"fallback": "qingicon:file-ts",
	});
}

export default Component;
