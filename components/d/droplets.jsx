import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irohspb3f.css';
import '../../css/b/bmfovvbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="irohspb3f"/><path class="bmfovvbog"/></g>`,
		"fallback": "kineticons:droplets",
	});
}

export default Component;
