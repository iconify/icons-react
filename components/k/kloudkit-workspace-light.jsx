import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hsxf8zbcg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hsxf8zbcg"/>`,
		"fallback": "selfhst:kloudkit-workspace-light",
	});
}

export default Component;
