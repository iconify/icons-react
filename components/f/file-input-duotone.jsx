import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g4ylxhs_s.css';
import '../../css/u/u-97tobaz.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/i/irucmk9ur.css';
import '../../css/q/qdv8dcckf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g4ylxhs_s"/><path class="u-97tobaz"/><path class="boz1ay-3b"/><path class="irucmk9ur"/><path class="qdv8dcckf"/></g>`,
		"fallback": "kineticons:file-input-duotone",
	});
}

export default Component;
