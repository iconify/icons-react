import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ujn9jbcgq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ujn9jbcgq"/>`,
		"fallback": "tabler:treasure-chest-filled",
	});
}

export default Component;
