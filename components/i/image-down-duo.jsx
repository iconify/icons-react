import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/szji8qbsj.css';
import '../../css/b/bx26uc31a.css';
import '../../css/g/gh-xu6u1e.css';
import '../../css/s/sy7kpcbuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="szji8qbsj"/><path class="bx26uc31a wm-s"/><path class="gh-xu6u1e"/><path class="sy7kpcbuo wm-a"/></g>`,
		"fallback": "withicons:image-down-duo",
	});
}

export default Component;
