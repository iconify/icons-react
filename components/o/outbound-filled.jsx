import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g2w_85_9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g2w_85_9p"/>`,
		"fallback": "tabler:outbound-filled",
	});
}

export default Component;
