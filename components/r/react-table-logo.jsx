import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ccd3vrbcw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ccd3vrbcw"/>`,
		"fallback": "kineticons:react-table-logo",
	});
}

export default Component;
