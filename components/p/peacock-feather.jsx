import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wi3vfmbif.css';
import '../../css/q/qo6brabbm.css';
import '../../css/t/tua2jd27c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wi3vfmbif"/><circle class="qo6brabbm wm-a"/><circle class="tua2jd27c wm-a"/></g>`,
		"fallback": "withicons:peacock-feather",
	});
}

export default Component;
