import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i24s-qc4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i24s-qc4k"/>`,
		"fallback": "tabler:circle-pause-filled",
	});
}

export default Component;
