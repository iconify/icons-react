import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kmjxn9bwk.css';
import '../../css/t/t080v1b6i.css';
import '../../css/b/b4ygsnb6r.css';
import '../../css/i/ic3t_d28m.css';
import '../../css/b/bvfcf8bru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="kmjxn9bwk"/><path class="t080v1b6i"/><path class="b4ygsnb6r"/><path class="ic3t_d28m"/><path class="bvfcf8bru"/></g>`,
		"fallback": "biskit:weight",
	});
}

export default Component;
