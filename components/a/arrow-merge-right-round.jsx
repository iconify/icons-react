import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kase9-b5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kase9-b5l"/>`,
		"fallback": "qingicon:arrow-merge-right-round",
	});
}

export default Component;
