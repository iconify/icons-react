import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bdf85bz_m.css';
import '../../css/p/pyg7mm2_j.css';
import '../../css/h/hk99wqa9p.css';
import '../../css/u/ubfq9xa6v.css';

const viewBox = {"width":175.59,"height":73.84};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bdf85bz_m"/><path class="pyg7mm2_j"/><path class="hk99wqa9p"/><path class="ubfq9xa6v"/>`,
		"fallback": "thesvg-color:seoul-broadcasting-system",
	});
}

export default Component;
