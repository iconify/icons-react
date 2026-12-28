import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w37bw-bot.css';
import '../../css/m/m6p817d7y.css';
import '../../css/o/o4kwxfbco.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w37bw-bot"/><path class="m6p817d7y"/><path class="o4kwxfbco"/>`,
		"fallback": "flag:mr-1x1",
	});
}

export default Component;
