import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/ukdrqrh1i.css';
import '../../css/v/vkbadrb6o.css';
import '../../css/d/dew9h5bhs.css';
import '../../css/r/rtc5vcgve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ukdrqrh1i"/><path class="vkbadrb6o"/><path class="dew9h5bhs"/><path class="rtc5vcgve"/></g>`,
		"fallback": "kubai-line:newspaper",
	});
}

export default Component;
