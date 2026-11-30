import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/ju509vbau.css';
import '../../css/h/hursb8e4h.css';
import '../../css/a/awe-hivvt.css';
import '../../css/v/vdv4rbi6f.css';
import '../../css/v/vcl28wbqz.css';
import '../../css/i/ivc0p9bus.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ju509vbau"/><path class="hursb8e4h"/><path class="awe-hivvt"/><path class="vdv4rbi6f"/><path class="vcl28wbqz"/><path class="ivc0p9bus"/></g>`,
		"fallback": "kineticons:nepali-rupee-duotone",
	});
}

export default Component;
