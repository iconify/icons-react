import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fcd7cdbqe.css';
import '../../css/d/du1ca8xbl.css';
import '../../css/l/lio6fyirw.css';
import '../../css/u/ui32hib9b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fcd7cdbqe"/><path class="du1ca8xbl"/><path class="lio6fyirw"/><path class="ui32hib9b"/></g>`,
		"fallback": "kineticons:georgian-lari",
	});
}

export default Component;
