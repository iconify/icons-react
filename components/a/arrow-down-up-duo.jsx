import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fgb-j-doz.css';
import '../../css/c/c7lfy3bmf.css';
import '../../css/f/fqwcbhb-i.css';
import '../../css/w/w6pcq3b-n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fgb-j-doz"/><path class="c7lfy3bmf wm-a"/><path class="fqwcbhb-i"/><path class="w6pcq3b-n wm-a"/></g>`,
		"fallback": "withicons:arrow-down-up-duo",
	});
}

export default Component;
