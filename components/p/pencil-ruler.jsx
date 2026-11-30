import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/h/hd1xsib5g.css';
import '../../css/l/l52dilbgx.css';
import '../../css/g/gb01hmtpo.css';
import '../../css/l/lgyb1wh6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGayNmCbTW" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="hd1xsib5g"/></mask></defs><g mask="url(#SVGayNmCbTW)"><path class="l52dilbgx"/></g><g mask="url(#SVGayNmCbTW)"><path class="gb01hmtpo"/></g><path class="lgyb1wh6s"/></g>`,
		"fallback": "kubai-line:pencil-ruler",
	});
}

export default Component;
