import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wrkz_abpu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wrkz_abpu"/>`,
		"fallback": "kineticons:sketch-logo",
	});
}

export default Component;
