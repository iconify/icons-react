import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s-d8rkb-v.css';
import '../../css/h/hpv06zfmd.css';
import '../../css/o/osnkhl3bx.css';
import '../../css/k/ka-jgnm7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s-d8rkb-v wm-k"/><path class="hpv06zfmd wm-k"/><path class="osnkhl3bx wm-a"/><path class="ka-jgnm7z wm-a"/>`,
		"fallback": "withicons-bauhaus:printer-check",
	});
}

export default Component;
