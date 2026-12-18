import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zupmdrcrt.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zupmdrcrt"/>`,
		"fallback": "selfhst:atlassian-statuspage-light",
	});
}

export default Component;
