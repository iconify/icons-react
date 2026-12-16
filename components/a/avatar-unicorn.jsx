import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tow7mjrvd.css';
import '../../css/d/dd0wcpnei.css';
import '../../css/m/me8fe1l_g.css';
import '../../css/c/cr3u0eadn.css';
import '../../css/j/jdyghjbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="tow7mjrvd"/><path class="dd0wcpnei wm-shine"/><path class="me8fe1l_g wm-k"/><path class="cr3u0eadn wm-a"/><path class="jdyghjbup wm-deco"/></g>`,
		"fallback": "withicons-kawaii:avatar-unicorn",
	});
}

export default Component;
