import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kpecp7b3s.css';
import '../../css/q/q-jwohbwn.css';
import '../../css/h/h21q5dyek.css';
import '../../css/v/vam109ntn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kpecp7b3s"/><path class="q-jwohbwn"/><path class="h21q5dyek"/><path class="vam109ntn"/></g>`,
		"fallback": "fmicon:mirroring-screen-twotone",
	});
}

export default Component;
