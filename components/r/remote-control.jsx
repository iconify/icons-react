import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/p/px9u0ccsx.css';
import '../../css/y/ylehi3hhy.css';
import '../../css/t/tnk37-ott.css';
import '../../css/q/q51bqy-rf.css';
import '../../css/i/illiaj-tv.css';
import '../../css/o/o7s5oxv7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="px9u0ccsx"/><path class="ylehi3hhy"/><path class="tnk37-ott"/><path class="q51bqy-rf"/><path class="illiaj-tv"/><path class="o7s5oxv7e"/></g>`,
		"fallback": "biskit:remote-control",
	});
}

export default Component;
