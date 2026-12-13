import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oc4k9gedh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oc4k9gedh"/>`,
		"fallback": "cbi:ikea-bilresa-scroll-wheel",
	});
}

export default Component;
