import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qmra54bdm.css';
import '../../css/a/az2t6kbyb.css';
import '../../css/s/sees2sg_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qmra54bdm"/><path class="az2t6kbyb"/><path class="sees2sg_k"/>`,
		"fallback": "pikaicons:filter-horizontal-duo-stroke",
	});
}

export default Component;
