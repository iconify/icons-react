import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q0g36o44w.css';
import '../../css/s/sdtq7qbwh.css';
import '../../css/t/tccuefbvc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q0g36o44w"/><path class="sdtq7qbwh"/><path class="tccuefbvc"/>`,
		"fallback": "pikaicons:stethoscope-duo-stroke",
	});
}

export default Component;
