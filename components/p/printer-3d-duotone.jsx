import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/d/df68e0bug.css';
import '../../css/d/dr12_eb7x.css';
import '../../css/h/h-720p16o.css';
import '../../css/o/oifr9zbpt.css';
import '../../css/b/bbtrl8fsf.css';
import '../../css/c/cgv9nbbdr.css';
import '../../css/r/r9svv324p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="df68e0bug"/><path class="dr12_eb7x"/><path class="h-720p16o"/><path class="oifr9zbpt"/><path class="bbtrl8fsf"/><path class="cgv9nbbdr"/><path class="r9svv324p"/></g>`,
		"fallback": "kineticons:printer-3d-duotone",
	});
}

export default Component;
