import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/j/j5x8gebnx.css';
import '../../css/k/kt0n7ebdr.css';
import '../../css/i/if3rkuh-l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="j5x8gebnx"/><path class="kt0n7ebdr"/></g><path class="if3rkuh-l"/>`,
		"fallback": "pikaicons:three-dots-menu-horizontal-duo-stroke",
	});
}

export default Component;
