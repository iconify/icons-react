import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pw71b9bmn.css';
import '../../css/t/tpg4jfbzn.css';
import '../../css/i/i0ofpmbgn.css';
import '../../css/f/fcniyibpk.css';
import '../../css/i/ir1ctdb-b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pw71b9bmn wm-shadow"/><path class="tpg4jfbzn wm-k"/><path class="i0ofpmbgn wm-k"/><path class="fcniyibpk wm-a"/><path class="ir1ctdb-b wm-a"/>`,
		"fallback": "withicons-pastel:trending-up-down",
	});
}

export default Component;
