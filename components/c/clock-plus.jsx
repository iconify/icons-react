import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/skdgsrbfs.css';
import '../../css/z/zts6kub-s.css';
import '../../css/g/gmx4uu9dc.css';
import '../../css/d/doh8v6wzz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="skdgsrbfs wm-k"/><path class="zts6kub-s"/><path class="gmx4uu9dc"/><path class="doh8v6wzz wm-s"/></g>`,
		"fallback": "withicons-bauhaus:clock-plus",
	});
}

export default Component;
