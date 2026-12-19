import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x69dwtboc.css';
import '../../css/r/rh6bwcb3a.css';
import '../../css/o/on_-lpbrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x69dwtboc"/><path class="rh6bwcb3a"/><path class="on_-lpbrn"/></g>`,
		"fallback": "fmicon:bitcoin-refresh-bulk",
	});
}

export default Component;
