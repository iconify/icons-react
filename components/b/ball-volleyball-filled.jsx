import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rl8oa_dwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rl8oa_dwq"/>`,
		"fallback": "tabler:ball-volleyball-filled",
	});
}

export default Component;
