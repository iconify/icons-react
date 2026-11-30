import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hb-oroy9a.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/f/fbs0f7bef.css';
import '../../css/s/sglcat5lk.css';
import '../../css/m/mu41vlsed.css';
import '../../css/s/sfovmsuyr.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGgpC9db4W" clipPathUnits="userSpaceOnUse"><path class="hb-oroy9a"/></clipPath><mask id="SVGTjFA6bhD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="fbs0f7bef"/></mask></defs><g mask="url(#SVGTjFA6bhD)"><path class="sglcat5lk"/></g><g clip-path="url(#SVGgpC9db4W)" mask="url(#SVGTjFA6bhD)"><path class="mu41vlsed"/></g><path class="sfovmsuyr"/></g>`,
		"fallback": "kubai-duotone:plane-takeoff",
	});
}

export default Component;
