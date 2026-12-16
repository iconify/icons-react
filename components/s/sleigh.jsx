import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b-puowbze.css';
import '../../css/g/gxsbi2bur.css';
import '../../css/f/f_2bde1jq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b-puowbze wm-k"/><path class="gxsbi2bur wm-k"/><path class="f_2bde1jq"/></g>`,
		"fallback": "withicons:sleigh",
	});
}

export default Component;
