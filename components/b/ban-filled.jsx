import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pzil3mbjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pzil3mbjq"/>`,
		"fallback": "tabler:ban-filled",
	});
}

export default Component;
