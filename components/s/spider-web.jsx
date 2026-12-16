import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/nr_wo1btp.css';
import '../../css/w/w156uebeh.css';
import '../../css/p/p7fj64bmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="nr_wo1btp wm-shadow"/><path class="w156uebeh"/><path class="p7fj64bmw"/></g>`,
		"fallback": "withicons-retro:spider-web",
	});
}

export default Component;
