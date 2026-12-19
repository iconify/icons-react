import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lb9mepb7m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lb9mepb7m"/>`,
		"fallback": "qingicon:git-pull-request-create",
	});
}

export default Component;
