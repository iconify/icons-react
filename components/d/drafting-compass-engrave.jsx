import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uwkuqib0r.css';
import '../../css/r/r_i4qlbgu.css';
import '../../css/h/h9r1lhbox.css';
import '../../css/h/h6qwt7bit.css';
import '../../css/a/a7bh-152p.css';
import '../../css/b/bgm-umbyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="uwkuqib0r wm-k"/><path class="r_i4qlbgu wm-a"/><path class="h9r1lhbox wm-shadow"/><path class="h6qwt7bit wm-a"/><path class="a7bh-152p wm-k"/><path class="bgm-umbyn wm-a"/></g>`,
		"fallback": "withicons:drafting-compass-engrave",
	});
}

export default Component;
