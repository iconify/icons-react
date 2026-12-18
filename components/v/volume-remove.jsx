import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/v9gu1ac_w.css';
import '../../css/n/ng3dv4b7i.css';
import '../../css/i/iqq-2zk9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="v9gu1ac_w"/><path class="ng3dv4b7i"/><path class="iqq-2zk9u"/></g>`,
		"fallback": "biskit:volume-remove",
	});
}

export default Component;
