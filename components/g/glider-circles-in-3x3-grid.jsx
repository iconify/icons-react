import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tcuzmwbzy.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tcuzmwbzy"/>`,
		"fallback": "pinhead:glider-circles-in-3x3-grid",
	});
}

export default Component;
