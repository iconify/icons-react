import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w37bw-bot.css';
import '../../css/u/uu24dcc0l.css';
import '../../css/f/fqr3e8v6q.css';
import '../../css/s/sfztxg--y.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w37bw-bot"/><path class="uu24dcc0l"/><path class="fqr3e8v6q"/><path class="sfztxg--y"/>`,
		"fallback": "flag:mr-1x1",
	});
}

export default Component;
