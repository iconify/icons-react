import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kkve9wb8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kkve9wb8g"/>`,
		"fallback": "qingicon:circle-voicemail",
	});
}

export default Component;
