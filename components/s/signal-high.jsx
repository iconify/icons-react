import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zwzzyab3c.css';
import '../../css/b/bc9y20byl.css';
import '../../css/p/p4w9xabzc.css';
import '../../css/k/ki0n9xumn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-deco zwzzyab3c"/><path class="bc9y20byl wm-k"/><path class="p4w9xabzc wm-k"/><path class="ki0n9xumn wm-k"/>`,
		"fallback": "withicons-bauhaus:signal-high",
	});
}

export default Component;
