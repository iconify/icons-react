import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jogz11bjw.css';
import '../../css/i/iucwfeb3u.css';
import '../../css/s/spzeeud1z.css';
import '../../css/x/xkaqikb9b.css';
import '../../css/q/qt1343bpo.css';
import '../../css/l/l1b96qb-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jogz11bjw wm-k"/><path class="iucwfeb3u wm-k"/><path class="spzeeud1z wm-k"/><path class="wm-k xkaqikb9b"/><path class="qt1343bpo wm-a"/><path class="l1b96qb-e wm-a"/>`,
		"fallback": "withicons-bauhaus:fishing-rod",
	});
}

export default Component;
