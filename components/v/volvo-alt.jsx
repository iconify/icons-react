import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/srt2_6dmx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="srt2_6dmx"/>`,
		"fallback": "cbi:volvo-alt",
	});
}

export default Component;
