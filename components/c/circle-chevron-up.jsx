import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kvf_ovbxa.css';
import '../../css/j/j7ywkgbws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kvf_ovbxa"/><path class="j7ywkgbws"/></g>`,
		"fallback": "matita:circle-chevron-up",
	});
}

export default Component;
