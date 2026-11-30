import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fjs9-4b-e.css';
import '../../css/s/sdwhwsn6i.css';
import '../../css/v/vvoa_actd.css';
import '../../css/o/ok9ioqb8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fjs9-4b-e"/><path class="sdwhwsn6i"/><path class="vvoa_actd"/><path class="ok9ioqb8x"/></g>`,
		"fallback": "kineticons:swap",
	});
}

export default Component;
