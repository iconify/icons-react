import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s_n3xpb7g.css';
import '../../css/v/v-153qb8a.css';
import '../../css/d/dq01ujb0h.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s_n3xpb7g"/><circle class="v-153qb8a"/><path class="dq01ujb0h"/>`,
		"fallback": "selfhst:freellmapi",
	});
}

export default Component;
