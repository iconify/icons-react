import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sg9w8_b5m.css';
import '../../css/r/r4h1hdaxx.css';
import '../../css/l/l5q714v4i.css';
import '../../css/a/ar4uzraji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sg9w8_b5m"/><path class="r4h1hdaxx"/><path class="l5q714v4i"/><path class="ar4uzraji"/></g>`,
		"fallback": "kubai-line:briefcase-business",
	});
}

export default Component;
