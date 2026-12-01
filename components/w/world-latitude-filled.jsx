import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ik9nmshcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ik9nmshcq"/>`,
		"fallback": "tabler:world-latitude-filled",
	});
}

export default Component;
