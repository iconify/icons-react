import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ovsa0gpux.css';
import '../../css/r/re4npcveg.css';
import '../../css/u/u-c5izb7p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ovsa0gpux"/><path class="re4npcveg"/><path class="u-c5izb7p"/></g>`,
		"fallback": "fmicon:teacher",
	});
}

export default Component;
