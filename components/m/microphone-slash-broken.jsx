import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m2vuepv_l.css';
import '../../css/x/xosuh3vkt.css';
import '../../css/a/aw0zs6bzu.css';
import '../../css/r/rwr64vb9o.css';
import '../../css/o/omn6kn7-y.css';
import '../../css/h/hwbuejbjm.css';
import '../../css/g/gyh2e5buj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m2vuepv_l"/><path class="xosuh3vkt"/><path class="aw0zs6bzu"/><path class="rwr64vb9o"/><path class="omn6kn7-y"/><path class="hwbuejbjm"/><path class="gyh2e5buj"/></g>`,
		"fallback": "fmicon:microphone-slash-broken",
	});
}

export default Component;
