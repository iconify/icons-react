import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qv_zoxo7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qv_zoxo7z"/>`,
		"fallback": "qingicon:washing-machine",
	});
}

export default Component;
