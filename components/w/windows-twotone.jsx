import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n_cyjh5hd.css';
import '../../css/t/tpwls7tzu.css';
import '../../css/u/u-ohdfa1t.css';
import '../../css/i/iml1orpbm.css';
import '../../css/v/vhgurbc7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n_cyjh5hd"><path class="tpwls7tzu"/><path class="u-ohdfa1t"/><path class="iml1orpbm"/><path class="vhgurbc7l"/></g>`,
		"fallback": "fmicon:windows-twotone",
	});
}

export default Component;
