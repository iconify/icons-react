import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/thjpcubvq.css';
import '../../css/l/lz7x-1b2u.css';
import '../../css/x/xoshe_5ki.css';
import '../../css/o/owj1bmbwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="thjpcubvq"/><path class="lz7x-1b2u"/></g><path class="xoshe_5ki"/><path class="owj1bmbwq"/></g>`,
		"fallback": "fmicon:shapes-duotone",
	});
}

export default Component;
