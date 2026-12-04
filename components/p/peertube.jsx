import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/twovmqb1k.css';
import '../../css/w/w2jrvtpkq.css';
import '../../css/z/zg7i3_fwa.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="twovmqb1k"/><path class="w2jrvtpkq"/><path class="zg7i3_fwa"/>`,
		"fallback": "selfhst:peertube",
	});
}

export default Component;
