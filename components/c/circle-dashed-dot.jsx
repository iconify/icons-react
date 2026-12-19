import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pbr-te2oc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pbr-te2oc"/>`,
		"fallback": "qingicon:circle-dashed-dot",
	});
}

export default Component;
