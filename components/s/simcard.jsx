import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/r/rani9crjk.css';
import '../../css/h/hqlerabsn.css';
import '../../css/l/l8f8nkbah.css';
import '../../css/h/hzn9f5b5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="rani9crjk"/><path class="hqlerabsn"/><path class="l8f8nkbah"/><path class="hzn9f5b5t"/></g>`,
		"fallback": "biskit:simcard",
	});
}

export default Component;
