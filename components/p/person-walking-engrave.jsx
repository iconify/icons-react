import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/v42lz_88s.css';
import '../../css/n/najtxubhl.css';
import '../../css/a/agetbsb3z.css';
import '../../css/r/r0t85no9f.css';
import '../../css/e/eksvmw3lk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="v42lz_88s wm-k"/><path class="najtxubhl wm-a"/><path class="agetbsb3z wm-shadow"/><path class="r0t85no9f wm-k"/><path class="eksvmw3lk wm-a"/></g>`,
		"fallback": "withicons:person-walking-engrave",
	});
}

export default Component;
