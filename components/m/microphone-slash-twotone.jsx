import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fa3y4uwvm.css';
import '../../css/l/laam58bpi.css';
import '../../css/p/p26ph-bxd.css';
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
		"content": `<g class="hntgybcog"><path class="fa3y4uwvm"/><path class="laam58bpi"/><path class="p26ph-bxd"/><path class="omn6kn7-y"/><path class="hwbuejbjm"/><path class="gyh2e5buj"/></g>`,
		"fallback": "fmicon:microphone-slash-twotone",
	});
}

export default Component;
