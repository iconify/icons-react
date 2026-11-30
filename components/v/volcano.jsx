import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gc-u68bpq.css';
import '../../css/t/tgpz0rbop.css';
import '../../css/e/edvqwl5kp.css';
import '../../css/i/ivk24ubui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gc-u68bpq"/><path class="tgpz0rbop"/><path class="edvqwl5kp"/><path class="ivk24ubui"/></g>`,
		"fallback": "kubai-line:volcano",
	});
}

export default Component;
