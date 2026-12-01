import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s-rziibhp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s-rziibhp"/>`,
		"fallback": "tabler:pencil-spark-filled",
	});
}

export default Component;
