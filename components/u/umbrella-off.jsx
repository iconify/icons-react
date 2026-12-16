import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/ltb2gubjm.css';
import '../../css/t/tfw0fqbja.css';
import '../../css/t/tyqe6wc3r.css';
import '../../css/y/yd5g5gb3g.css';
import '../../css/v/v0eyaibau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ltb2gubjm wm-shadow"/><path class="tfw0fqbja"/><path class="tyqe6wc3r"/><path class="yd5g5gb3g"/><path class="v0eyaibau wm-s"/></g>`,
		"fallback": "withicons-retro:umbrella-off",
	});
}

export default Component;
