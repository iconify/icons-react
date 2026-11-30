import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s4wxy8buh.css';
import '../../css/s/s9bo3f1fw.css';
import '../../css/q/q3srlnbfr.css';
import '../../css/m/m6bwtccfj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s4wxy8buh"/><path class="s9bo3f1fw"/><path class="q3srlnbfr"/><path class="m6bwtccfj"/></g>`,
		"fallback": "kineticons:lamp-ceiling-filled",
	});
}

export default Component;
