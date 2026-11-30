import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/eo93mlwdj.css';
import '../../css/o/o13dfbb7u.css';
import '../../css/o/osu4q3bue.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="eo93mlwdj"/><path class="o13dfbb7u"/><path class="osu4q3bue"/></g>`,
		"fallback": "kubai-line:fish",
	});
}

export default Component;
