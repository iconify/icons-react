import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p9ewanb7h.css';
import '../../css/r/rh_ujpbir.css';
import '../../css/d/dfibd616g.css';
import '../../css/r/r-hrgcc2d.css';
import '../../css/r/rqfv0cc7i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p9ewanb7h wm-k"/><path class="rh_ujpbir wm-a"/><path class="dfibd616g wm-a"/><path class="r-hrgcc2d wm-a"/><path class="rqfv0cc7i wm-a"/>`,
		"fallback": "withicons-bauhaus:scan-qr-code",
	});
}

export default Component;
