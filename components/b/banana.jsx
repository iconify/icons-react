import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sytkix0qk.css';
import '../../css/g/g--07ubut.css';
import '../../css/t/trd0ljbdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sytkix0qk wm-k"/><path class="g--07ubut wm-k"/><path class="trd0ljbdc wm-k"/>`,
		"fallback": "withicons-bauhaus:banana",
	});
}

export default Component;
