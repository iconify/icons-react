import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/ok1fd9brd.css';
import '../../css/p/pmg6jnbcj.css';
import '../../css/b/bdxzfkzzn.css';
import '../../css/f/fbtizfb7i.css';
import '../../css/g/gnbva0-7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ok1fd9brd wm-shadow"/><path class="pmg6jnbcj"/><path class="bdxzfkzzn"/><path class="fbtizfb7i"/><path class="gnbva0-7i"/></g>`,
		"fallback": "withicons-retro:snail",
	});
}

export default Component;
