import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mja955j-z.css';
import '../../css/y/ymhuvfz3p.css';
import '../../css/n/nok4zacfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mja955j-z"/><path class="ymhuvfz3p"/><path class="nok4zacfl"/><path class="mja955j-z"/></g>`,
		"fallback": "kineticons:phone-forwarded-duotone",
	});
}

export default Component;
