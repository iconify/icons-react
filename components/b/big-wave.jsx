import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/itimf2_ba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="itimf2_ba"/>`,
		"fallback": "vadivam:big-wave",
	});
}

export default Component;
