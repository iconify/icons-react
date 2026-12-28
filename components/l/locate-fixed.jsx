import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q6j6feh9p.css';
import '../../css/x/x54flmb9c.css';
import '../../css/m/m01dvlbvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="q6j6feh9p"/><path class="x54flmb9c"/><path class="m01dvlbvj"/></g>`,
		"fallback": "kubai-line:locate-fixed",
	});
}

export default Component;
