import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ycnf7m7jo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ycnf7m7jo"/>`,
		"fallback": "tabler:circle-stop-filled",
	});
}

export default Component;
