import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/q/qiwz1lbai.css';
import '../../css/n/ngix35b6t.css';
import '../../css/u/uqtsxd29d.css';
import '../../css/s/sj6b3pbnd.css';
import '../../css/n/nuj7y8b5m.css';
import '../../css/u/u8uux8b9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="qiwz1lbai wm-shadow"/><path class="ngix35b6t"/><path class="uqtsxd29d"/><path class="sj6b3pbnd"/><path class="nuj7y8b5m wm-shine"/><path class="u8uux8b9e wm-deco"/></g>`,
		"fallback": "withicons-sticker:trending-up-down",
	});
}

export default Component;
