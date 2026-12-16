import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u84340b6l.css';
import '../../css/e/ec-lapmaw.css';
import '../../css/v/vjr8b9jwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="u84340b6l wm-k"/><path class="ec-lapmaw wm-a"/><path class="vjr8b9jwh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:repeat",
	});
}

export default Component;
