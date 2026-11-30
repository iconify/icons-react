import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nl-waubgo.css';
import '../../css/g/gtgd75byf.css';
import '../../css/b/bepiom-4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nl-waubgo"/><path class="gtgd75byf"/><path class="bepiom-4f"/></g>`,
		"fallback": "kineticons:log-out",
	});
}

export default Component;
