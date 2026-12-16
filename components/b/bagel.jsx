import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vehwf_nyc.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vehwf_nyc"/>`,
		"fallback": "pinhead:bagel",
	});
}

export default Component;
