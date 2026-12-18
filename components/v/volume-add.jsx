import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gztai6b3u.css';
import '../../css/d/dnjr31b9o.css';
import '../../css/i/iqq-2zk9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="gztai6b3u"/><path class="dnjr31b9o"/><path class="iqq-2zk9u"/></g>`,
		"fallback": "biskit:volume-add",
	});
}

export default Component;
