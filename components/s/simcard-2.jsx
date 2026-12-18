import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rani9crjk.css';
import '../../css/e/ej1ir4fwb.css';
import '../../css/n/nexzomvoz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rani9crjk"/><path class="ej1ir4fwb"/><path class="nexzomvoz"/></g>`,
		"fallback": "biskit:simcard-2",
	});
}

export default Component;
