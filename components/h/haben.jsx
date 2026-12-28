import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o_9pox2ct.css';
import '../../css/f/fegh_1i6b.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="o_9pox2ct"/><path class="fegh_1i6b"/>`,
		"fallback": "selfhst:haben",
	});
}

export default Component;
