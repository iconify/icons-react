import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/l/l5ola1b4n.css';
import '../../css/y/ypqxi80ko.css';
import '../../css/j/jytpa27zv.css';
import '../../css/n/nwi9bpbtl.css';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bx35nkbqm.css';
import '../../css/b/bo3ut8b2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGtZp5Fb7O" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="l5ola1b4n"/><path class="ypqxi80ko"/><path class="jytpa27zv"/><path class="nwi9bpbtl"/></mask><g mask="url(#SVGtZp5Fb7O)" class="cuyn6tgcc"><path class="bx35nkbqm"/><path class="bo3ut8b2l"/></g>`,
		"fallback": "fmicon:server-bold",
	});
}

export default Component;
