import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/ntoht9b2i.css';
import '../../css/i/ie1fkab5w.css';
import '../../css/g/gg6jr8oaf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ntoht9b2i"/><path class="ie1fkab5w"/><path class="gg6jr8oaf"/></g>`,
		"fallback": "kineticons:skip-forward-filled",
	});
}

export default Component;
