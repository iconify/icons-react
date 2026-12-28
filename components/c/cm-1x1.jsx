import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g2cjzjola.css';
import '../../css/y/yazmefbnv.css';
import '../../css/y/yn0-6obbd.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g2cjzjola"/><path class="yazmefbnv"/><path class="yn0-6obbd"/>`,
		"fallback": "flag:cm-1x1",
	});
}

export default Component;
