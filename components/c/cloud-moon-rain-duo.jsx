import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qbacp2bwm.css';
import '../../css/a/a43ol83_p.css';
import '../../css/d/dkfws9ftw.css';
import '../../css/m/m9-4k6y9w.css';
import '../../css/r/refcjj92h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qbacp2bwm"/><path class="a43ol83_p wm-a"/><path class="dkfws9ftw wm-s"/><path class="m9-4k6y9w"/><path class="refcjj92h wm-a"/></g>`,
		"fallback": "withicons:cloud-moon-rain-duo",
	});
}

export default Component;
