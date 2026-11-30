import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/q6j6feh9p.css';
import '../../css/p/pk6-i4wrd.css';
import '../../css/e/e41tetbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="q6j6feh9p"/><path class="pk6-i4wrd"/><path class="e41tetbia"/></g>`,
		"fallback": "kubai-line:ship-wheel",
	});
}

export default Component;
