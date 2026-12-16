import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wtloudwuf.css';
import '../../css/h/htu-loo8d.css';
import '../../css/b/byh_0yb5r.css';
import '../../css/e/ebl6d7yuk.css';
import '../../css/g/g8n191bla.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wtloudwuf"/><path class="htu-loo8d wm-shine"/><path class="byh_0yb5r wm-k"/><path class="ebl6d7yuk wm-a"/><path class="g8n191bla wm-deco"/></g>`,
		"fallback": "withicons-kawaii:gamepad",
	});
}

export default Component;
