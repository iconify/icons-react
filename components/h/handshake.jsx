import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/aupdcdcem.css';
import '../../css/x/xmyxy4-sa.css';
import '../../css/n/n9gmfbpvp.css';
import '../../css/u/u-lz5ub3c.css';
import '../../css/a/aqc0hebfa.css';
import '../../css/u/um-9rmm7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="aupdcdcem wm-shadow"/><path class="wm-shadow xmyxy4-sa"/><path class="n9gmfbpvp"/><path class="u-lz5ub3c"/><path class="aqc0hebfa"/><path class="um-9rmm7a"/></g>`,
		"fallback": "withicons-brutal:handshake",
	});
}

export default Component;
