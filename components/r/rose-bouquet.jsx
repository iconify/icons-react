import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uhthibbqc.css';
import '../../css/o/opqsx2brg.css';
import '../../css/v/vc4sx4beh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uhthibbqc"/><path class="opqsx2brg wm-k"/><path class="vc4sx4beh wm-a"/></g>`,
		"fallback": "withicons-kawaii:rose-bouquet",
	});
}

export default Component;
