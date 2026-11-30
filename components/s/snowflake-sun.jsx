import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xdczaab5t.css';
import '../../css/p/pgtge6bms.css';
import '../../css/l/lrjefpc6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xdczaab5t"/><path class="pgtge6bms"/><path class="lrjefpc6z"/></g>`,
		"fallback": "tabler:snowflake-sun",
	});
}

export default Component;
