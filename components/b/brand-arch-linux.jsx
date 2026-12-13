import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z49cn4bfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z49cn4bfs"/>`,
		"fallback": "tabler:brand-arch-linux",
	});
}

export default Component;
