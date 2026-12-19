import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mfig3nwpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mfig3nwpw"/>`,
		"fallback": "fmicon:voice-square-bold",
	});
}

export default Component;
