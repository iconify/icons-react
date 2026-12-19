import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/b/bx35nkbqm.css';
import '../../css/b/bo3ut8b2l.css';
import '../../css/l/l5ola1b4n.css';
import '../../css/y/ypqxi80ko.css';
import '../../css/w/w2d2u2bad.css';
import '../../css/b/bjcrw88kk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><g class="n52mgrb1s"><path class="bx35nkbqm"/><path class="bo3ut8b2l"/></g><path class="l5ola1b4n"/><path class="ypqxi80ko"/><path class="w2d2u2bad"/><path class="bjcrw88kk"/></g>`,
		"fallback": "fmicon:server-bulk",
	});
}

export default Component;
