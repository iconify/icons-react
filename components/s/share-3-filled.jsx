import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b5qyrlb5w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b5qyrlb5w"/>`,
		"fallback": "tabler:share-3-filled",
	});
}

export default Component;
