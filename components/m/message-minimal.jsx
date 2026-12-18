import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/ohvshsacv.css';
import '../../css/g/g4xhydbgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ohvshsacv"/><path class="g4xhydbgt"/></g>`,
		"fallback": "biskit:message-minimal",
	});
}

export default Component;
