import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/w/w2zzce2si.css';
import '../../css/k/kjbehjj8e.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oevewegdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGZh7hldaj" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="w2zzce2si"/><path class="kjbehjj8e"/></mask><g mask="url(#SVGZh7hldaj)" class="ft5dv1b6b"><path class="oevewegdi"/></g>`,
		"fallback": "fmicon:database-bold",
	});
}

export default Component;
