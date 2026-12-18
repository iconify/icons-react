import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n-st9t4pd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n-st9t4pd"/>`,
		"fallback": "nodo:footprints",
	});
}

export default Component;
