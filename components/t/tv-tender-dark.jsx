import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mz8cmbw8l.css';
import '../../css/l/lqmf5sjrr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mz8cmbw8l"/><path class="lqmf5sjrr"/>`,
		"fallback": "selfhst:tv-tender-dark",
	});
}

export default Component;
