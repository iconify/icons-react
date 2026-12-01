import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ffx0rwbhy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ffx0rwbhy"/>`,
		"fallback": "tabler:moustache-filled",
	});
}

export default Component;
