import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/g/goy_4nffs.css';
import '../../css/v/vk24e2b0a.css';
import '../../css/x/xlpyszrda.css';
import '../../css/a/a_-8_1b-v.css';
import '../../css/m/m1wyev29g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="goy_4nffs"/><path class="vk24e2b0a wm-shine"/><path class="wm-k xlpyszrda"/><path class="a_-8_1b-v wm-a"/><path class="m1wyev29g wm-deco"/></g>`,
		"fallback": "withicons-kawaii:binoculars",
	});
}

export default Component;
