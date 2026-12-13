import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zir3ujbxv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zir3ujbxv"/>`,
		"fallback": "selfhst:jfrog-ai-security",
	});
}

export default Component;
