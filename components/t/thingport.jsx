import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e7z56c_ef.css';
import '../../css/q/qfep92syg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e7z56c_ef"/><path class="qfep92syg"/>`,
		"fallback": "selfhst:thingport",
	});
}

export default Component;
