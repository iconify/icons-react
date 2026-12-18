import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q2y56ccql.css';
import '../../css/s/sdr5a9bse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q2y56ccql"/><path class="sdr5a9bse"/>`,
		"fallback": "pikaicons:user-duo-stroke",
	});
}

export default Component;
