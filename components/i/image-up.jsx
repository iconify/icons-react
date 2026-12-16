import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gh-xu6u1e.css';
import '../../css/s/sy7kpcbuo.css';
import '../../css/f/fkk03z1eo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gh-xu6u1e"/><path class="sy7kpcbuo wm-a"/><path class="fkk03z1eo wm-s"/></g>`,
		"fallback": "withicons:image-up",
	});
}

export default Component;
